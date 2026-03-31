import { memo } from 'react'
import { Text, StyleSheet } from 'react-native'

type Props = {
  count: number
  max: number
}

/*
 * 🏎️ Performance: memo() — only re-renders when count or max changes.
 *    Extracted here so the parent field components can import it without
 *    re-defining it inline (which would create a new component type each render).
 *
 *    Rule: `rerender-no-inline-components` — never define a component inside
 *    another component's render function.
 */
export const CharCounter = memo(function CharCounter({ count, max }: Props) {
  const isNearLimit = count > max * 0.8
  const isAtLimit = count >= max

  return (
    <Text
      style={[
        styles.text,
        isNearLimit && styles.warning,
        isAtLimit && styles.danger,
      ]}
    >
      {count}/{max}
    </Text>
  )
})

const styles = StyleSheet.create({
  text: {
    fontSize: 12,
    color: '#9ca3af',
    textAlign: 'right',
  },
  warning: {
    color: '#f59e0b',
  },
  danger: {
    color: '#ef4444',
  },
})
