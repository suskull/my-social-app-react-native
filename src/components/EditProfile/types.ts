import type { TextInput } from 'react-native'

// ── Form data shape ────────────────────────────

export type EditProfileFormData = {
  displayName: string
  handle: string
  bio: string
  website: string
  password: string
}

// ── Imperative handle exposed by each field ────
//
// 📝 Learning: This is RN's equivalent of HTML's `form.elements.name.value`.
//    Since we don't use controlled state in the parent (for perf), the parent
//    reads each field's value at save-time via getValue().
//
// ⚠️ Edge case: Don't confuse this with React refs. This is a custom object
//    we pass back to the parent via a callback — it's an "escape hatch" for
//    imperative reads without lifting state or causing re-renders.

export type FieldHandle = {
  getValue: () => string
}

// ── Re-exported RN type shorthand ─────────────
//
// ⚠️ Edge case: React 19 changed useRef<T>() to return RefObject<T | null>
//    instead of MutableRefObject<T | null>. The type must include null.
//    Old: React.RefObject<TextInput>
//    New: React.RefObject<TextInput | null>

export type TextInputRef = React.RefObject<TextInput | null>
