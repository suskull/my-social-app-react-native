import { memo } from 'react'
import { Pressable, Text, StyleSheet } from 'react-native'

type Props = {
  isSaved: boolean
  onPress: () => void
}

/*
 * 🏎️ Performance: `rerender-memo`
 *    Isolated so that when `isSaved` flips (parent re-renders), only this
 *    component updates. All field components are unaffected.
 *
 * ⚠️ Edge case: android_ripple color should be semi-transparent white
 *    on colored buttons so the ripple blends naturally on any button color.
 */
export const SaveButton = memo(function SaveButton({ isSaved, onPress }: Props) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        isSaved && styles.success,
      ]}
      onPress={onPress}
      android_ripple={{ color: 'rgba(255,255,255,0.3)' }}
      accessibilityRole="button"
      accessibilityLabel={isSaved ? 'Profile saved' : 'Save profile changes'}
    >
      <Text style={styles.text}>
        {isSaved ? '✓ Saved!' : 'Save changes'}
      </Text>
    </Pressable>
  )
})

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#0085ff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 8,
    // ⚠️ Edge case: Need BOTH shadow* (iOS) and elevation (Android)
    shadowColor: '#0085ff',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },
  success: {
    backgroundColor: '#16a34a',
    shadowColor: '#16a34a',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
})
