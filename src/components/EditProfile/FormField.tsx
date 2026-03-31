import type { ReactNode } from 'react'
import { View, Text, StyleSheet } from 'react-native'

type Props = {
  label: string
  children: ReactNode
}

/*
 * 📝 Learning: "compound component" pattern lite —
 *    the wrapper owns layout/label, caller provides the input via children.
 *    Compare to Bluesky's Button → ButtonText / ButtonIcon composition.
 */
export function FormField({ label, children }: Props) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  )
}

// ── Shared input style exported for field components ──────────────────
//
// ⚠️ Edge case: Android adds default bottom padding on TextInput.
//    Explicit paddingVertical overrides it. You must set BOTH paddingTop
//    and paddingBottom (via paddingVertical) for this to work correctly.

export const inputStyle = StyleSheet.create({
  input: {
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 16,
    color: '#1a1a2e',
    backgroundColor: '#fff',
  },
})

const styles = StyleSheet.create({
  field: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#374151',
    letterSpacing: 0.3,
    textTransform: 'uppercase',
  },
})
