import { useState, useRef, useCallback } from 'react'
import {
  View,
  Image,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
} from 'react-native'

import { SaveButton } from './SaveButton'
import { DisplayNameField } from './fields/DisplayNameField'
import { HandleField } from './fields/HandleField'
import { BioField } from './fields/BioField'
import { WebsiteField } from './fields/WebsiteField'
import { PasswordField } from './fields/PasswordField'
import type { EditProfileFormData, FieldHandle } from './types'

export type { EditProfileFormData }

// ──────────────────────────────────────────────
// EditProfile (main component)
// ──────────────────────────────────────────────
/*
 * 🏎️ Performance summary (rerender rules applied):
 *
 *    BEFORE (monolithic file):
 *      → Every keystroke re-renders all 5 fields: O(fields) per keystroke
 *
 *    AFTER (colocated state + memo):
 *      → Typing in one field re-renders ONLY that field + its CharCounter
 *      → All other fields: zero re-renders
 *      → Parent: zero re-renders during typing
 *      → Parent only re-renders on Save (isSaved flip), and memo prevents
 *         field re-renders even then
 *
 * 📝 Architecture: `rerender-defer-reads`
 *    This component has NO form state. It reads field values imperatively
 *    via FieldHandle.getValue() only at save time. This is the key insight
 *    — you don't need to subscribe to state you only use in event handlers.
 */
export function EditProfile({
  onSave,
}: {
  onSave?: (data: EditProfileFormData) => void
}) {
  const [isSaved, setIsSaved] = useState(false)

  // Imperative handles — read values at save time, no subscriptions
  const fieldRefs = useRef<Record<keyof EditProfileFormData, FieldHandle | null>>({
    displayName: null,
    handle: null,
    bio: null,
    website: null,
    password: null,
  })

  // Focus refs for the "Next" button chain between inputs
  const handleInputRef = useRef<TextInput>(null)
  const bioInputRef = useRef<TextInput>(null)
  const websiteInputRef = useRef<TextInput>(null)
  const passwordInputRef = useRef<TextInput>(null)

  // Stable save callback — reads from refs, safe with empty deps
  const handleSave = useCallback(() => {
    const data: EditProfileFormData = {
      displayName: fieldRefs.current.displayName?.getValue() ?? '',
      handle: fieldRefs.current.handle?.getValue() ?? '',
      bio: fieldRefs.current.bio?.getValue() ?? '',
      website: fieldRefs.current.website?.getValue() ?? '',
      password: fieldRefs.current.password?.getValue() ?? '',
    }
    setIsSaved(true)
    onSave?.(data)
  }, [onSave])

  // Stable onRef callbacks — empty deps since they only write to a ref
  const onDisplayNameRef = useCallback((ref: FieldHandle) => { fieldRefs.current.displayName = ref }, [])
  const onHandleRef = useCallback((ref: FieldHandle) => { fieldRefs.current.handle = ref }, [])
  const onBioRef = useCallback((ref: FieldHandle) => { fieldRefs.current.bio = ref }, [])
  const onWebsiteRef = useCallback((ref: FieldHandle) => { fieldRefs.current.website = ref }, [])
  const onPasswordRef = useCallback((ref: FieldHandle) => { fieldRefs.current.password = ref }, [])

  return (
    /*
     * 📝 Learning: KeyboardAvoidingView pushes content above the software keyboard.
     *
     * ⚠️ Edge case: behavior must branch on platform:
     *    iOS  → 'padding' (adjusts bottom padding of the view)
     *    Android → 'height' (shrinks the view's height)
     *
     * ⚠️ Edge case: keyboardVerticalOffset — add the height of any fixed
     *    header/navbar here, otherwise content shifts too far.
     *
     * ⚠️ Edge case: KAV breaks in complex layouts (modals, nested navigators).
     *    Escape hatch: react-native-avoid-softinput patches the native window directly.
     */
    <KeyboardAvoidingView
      style={styles.flex1}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
    >
      {/*
       * ⚠️ Edge case: keyboardShouldPersistTaps="handled"
       *    Without this, the first tap on Save just dismisses the keyboard
       *    and the user must tap AGAIN to actually press Save.
       *
       * ⚠️ Edge case: keyboardDismissMode="on-drag"
       *    Dismisses keyboard as soon as the user starts scrolling — feels natural.
       */}
      <ScrollView
        style={styles.flex1}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        // keyboardDismissMode="on-drag"
        keyboardDismissMode="interactive"
      >
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Image
            source={require('../../../assets/avatar-placeholder.png')}
            style={styles.avatar}
            accessibilityLabel="Profile photo"
          />
          <Pressable
            style={({ pressed }) => [styles.changePhotoBtn, pressed && styles.pressed]}
            android_ripple={{ color: 'rgba(0,133,255,0.15)', borderless: false }}
          >
            <Text style={styles.changePhotoText}>Change photo</Text>
          </Pressable>
        </View>

        {/* Form fields */}
        <View style={styles.form}>
          <DisplayNameField
            defaultValue="Alice Johnson"
            onRef={onDisplayNameRef}
            onSubmitEditing={() => handleInputRef.current?.focus()}
          />
          <HandleField
            defaultValue="alice.bsky.social"
            inputRef={handleInputRef}
            onRef={onHandleRef}
            onSubmitEditing={() => bioInputRef.current?.focus()}
          />
          <BioField
            defaultValue="Frontend developer 🚀 Building beautiful apps with React Native."
            inputRef={bioInputRef}
            onRef={onBioRef}
          />
          <WebsiteField
            defaultValue=""
            inputRef={websiteInputRef}
            onRef={onWebsiteRef}
            onSubmitEditing={() => passwordInputRef.current?.focus()}
          />
          <PasswordField
            inputRef={passwordInputRef}
            onRef={onPasswordRef}
            onSubmitEditing={handleSave}
          />
          <SaveButton isSaved={isSaved} onPress={handleSave} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  flex1: { flex: 1 },
  content: {
    /*
     * ⚠️ Edge case: contentContainerStyle vs style on ScrollView
     *    - style       → outer fixed container (bg, flex, border)
     *    - contentContainerStyle → the scrollable inner content (padding, alignment)
     *    Putting justifyContent on `style` does nothing — it must go here.
     */
    padding: 16,
    paddingBottom: 48,
  },
  avatarSection: {
    alignItems: 'center',
    marginBottom: 32,
    gap: 12,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
  },
  changePhotoBtn: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#0085ff',
  },
  changePhotoText: {
    color: '#0085ff',
    fontSize: 14,
    fontWeight: '600',
  },
  pressed: { opacity: 0.7 },
  form: { gap: 20 },
})
