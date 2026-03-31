import { useState } from 'react'
import {
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native'

import { useTheme, atoms as a } from '../../alf'

// ──────────────────────────────────────────────
// Types
// ──────────────────────────────────────────────

type ProfileCardProps = {
  /** Display name shown as the main heading */
  displayName: string
  /** Handle shown below the name, e.g. "@alice" */
  handle: string
  /** Short bio / description */
  bio: string
  /**
   * Avatar image source.
   * - Local: require('./path.png')
   * - Remote: { uri: 'https://...' }
   *
   * ⚠️ Edge case: <Image> requires explicit dimensions — if you forget
   * width/height, it renders as 0×0 (unlike web <img> which auto-sizes).
   */
  avatar: { uri: string } | number
  /** Number of followers to display */
  followers: number
  /** Number of following to display */
  following: number
}

// ──────────────────────────────────────────────
// Component
// ──────────────────────────────────────────────

export function ProfileCard({
  displayName,
  handle,
  bio,
  avatar,
  followers,
  following,
}: ProfileCardProps) {
  const [isFollowing, setIsFollowing] = useState(false)
  const t = useTheme()

  return (
    <View style={[a.p_lg, t.atoms.bg, styles.card]}>
      {/* ── Header row: Avatar + Info + Button ── */}
      <View style={[a.flex_row, a.items_center, styles.headerRow]}>
        {/*
         * 📝 Learning: <Image> ALWAYS needs explicit width/height.
         *    Without them, the image is 0×0 (invisible).
         *
         * ⚠️ Edge case: borderRadius on Android clips the image.
         *    Wrap in a View with overflow: 'hidden' as escape hatch
         *    if borderRadius on Image stops working in certain RN versions.
         */}
        <Image
          source={avatar}
          style={[styles.avatar]}
          // ⚠️ No `alt` prop in RN! Use accessibilityLabel instead.
          accessibilityLabel={`${displayName}'s avatar`}
        />

        <View style={[a.flex_1, styles.info]}>
          {/*
           * 📝 Learning: <Text> MUST wrap all strings.
           *    <View>Hello</View> → CRASH!
           *    <View><Text>Hello</Text></View> → ✅
           *
           * ⚠️ Edge case: Nested <Text> inherits parent font styles.
           *    This is the ONE exception to "no cascading" in RN.
           */}
          <Text style={[styles.displayName, t.atoms.text]} numberOfLines={1}>
            {displayName} <Text>hahaha</Text>
          </Text>

          {/*
           * ⚠️ Edge case: numberOfLines + ellipsizeMode for truncation.
           *    On Android, ellipsizeMode="clip" sometimes adds unwanted space.
           *    Stick with "tail" (default) for safety.
           */}
          {/* <Text style={[styles.handle, t.atoms.text_contrast_600]} numberOfLines={1} ellipsizeMode="tail"> */}
          <Text style={[styles.handle, t.atoms.text_contrast_600]} numberOfLines={1} ellipsizeMode="tail">
            {handle}123
          </Text>
        </View>

        {/*
         * 📝 Learning: Pressable replaces <button>.
         *    - style can be a function: style={({ pressed }) => [...]}
         *    - render children can also be a function for pressed state
         *
         * ⚠️ Edge case: Pressable has NO default visual feedback!
         *    If you forget to style the pressed state, users get zero feedback.
         *    Escape hatch: use TouchableOpacity for quick opacity feedback.
         *
         * ⚠️ Edge case: hitSlop — small buttons are hard to tap.
         *    Apple recommends 44×44pt minimum touch targets.
         *    Use hitSlop to extend invisible touch area.
         *
         * ⚠️ Edge case: android_ripple — Android users expect ripple feedback.
         *    iOS doesn't show ripple, so this is platform-specific UX.
         */}
        <Pressable
          onPress={() => setIsFollowing(!isFollowing)}
          // hitSlop={20} // ← Extends touch area by 8pt on all sides
          // android_ripple={{ color: 'rgba(255,255,255,0.3)', borderless: false }}
          // PressableStateCallbackType

          style={({ pressed }) => [
            styles.followButton,
            isFollowing && styles.followButtonActive,
            // ⚠️ pressed state — without this, there's NO visual feedback!
            pressed && styles.followButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel={isFollowing ? 'Unfollow' : 'Follow'}
        >
          {({ pressed }) => (
            <Text
              style={[
                styles.followButtonText,
                isFollowing && styles.followButtonTextActive,
                pressed && { opacity: 0.8 },
              ]}
            >
              {isFollowing ? 'Following' : 'Follow'}
            </Text>
          )}
        </Pressable>
      </View>

      {/* ── Bio ── */}
      {/*
       * ⚠️ Edge case: numberOfLines={3} truncates with "..." at end.
       *    But maxFontSizeMultiplier is important for accessibility:
       *    Without it, users with large system font can break your layout.
       *    Use maxFontSizeMultiplier={1.3} to cap scaling.
       */}
      <Text
        style={[styles.bio, t.atoms.text_contrast_500]}
        numberOfLines={3}
        maxFontSizeMultiplier={1.3}
      >
        {bio}
      </Text>

      {/* ── Stats row ── */}
      <View style={[a.flex_row, styles.statsRow]}>
        <View style={[a.flex_row, styles.stat]}>
          <Text style={[styles.statNumber, t.atoms.text]}>{formatNumber(followers)}</Text>
          <Text style={[styles.statLabel, t.atoms.text_contrast_600]}> followers</Text>
        </View>
        <View style={[a.flex_row, styles.stat]}>
          <Text style={[styles.statNumber, t.atoms.text]}>{formatNumber(following)}</Text>
          <Text style={[styles.statLabel, t.atoms.text_contrast_600]}> following</Text>
        </View>
      </View>
    </View>
  )
}

// ──────────────────────────────────────────────
// Helpers
// ──────────────────────────────────────────────

function formatNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`
  return String(num)
}

// ──────────────────────────────────────────────
// Styles
// ──────────────────────────────────────────────
/*
 * 📝 Learning: StyleSheet.create() is the RN equivalent of CSS.
 *    - No shorthand: no `margin: '10 20'`, use marginVertical/marginHorizontal
 *    - No `px`, `rem`, `em` — just raw numbers (density-independent pixels)
 *    - flexDirection defaults to 'column' (unlike web's 'row')
 *    - borderRadius: '50%' does NOT work — use a large number like 999
 *
 * ⚠️ Edge case: StyleSheet.create() FREEZES the objects.
 *    You can't mutate them later. For dynamic styles, use array syntax:
 *    style={[styles.base, { backgroundColor: dynamicColor }]}
 */
const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    // ⚠️ Edge case: Shadows are DIFFERENT on iOS vs Android
    // iOS uses shadow*, Android uses elevation. You need BOTH.
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3, // ← Android ONLY reads this, ignores shadow* props
    marginHorizontal: 16,
    marginVertical: 8,
  },
  // red: {
  //   color: 'red',
  // },

  headerRow: {
    gap: 12, // ← gap works in RN 0.71+ (you're on 0.83, so safe)
  },

  avatar: {
    width: 56,
    height: 56,
    // ⚠️ Edge case: borderRadius: '50%' does NOT work on native!
    // Escape hatch: use half of width/height, or a big number.
    borderRadius: 28, // = width / 2 for a perfect circle
  },

  info: {
    gap: 2,
  },

  displayName: {
    fontSize: 17,
    fontWeight: '700',
  },

  handle: {
    fontSize: 14,
  },

  followButton: {
    backgroundColor: '#0085ff',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 999, // ← fully rounded pill shape
  },

  followButtonActive: {
    backgroundColor: '#e5e7eb',
  },

  followButtonPressed: {
    // ⚠️ This is the pressed feedback. Without it, users get NOTHING.
    opacity: 0.85,
    transform: [{ scale: 0.97 }],
  },

  followButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },

  followButtonTextActive: {
    color: '#374151',
  },

  bio: {
    fontSize: 15,
    lineHeight: 21,
    marginTop: 12,
  },

  statsRow: {
    gap: 24,
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: StyleSheet.hairlineWidth, // ← thinnest possible line (1px on most devices)
    borderTopColor: '#e5e7eb',
  },

  stat: {
    alignItems: 'baseline',
  },

  statNumber: {
    fontSize: 15,
    fontWeight: '700',
  },

  statLabel: {
    fontSize: 14,
  },
})
