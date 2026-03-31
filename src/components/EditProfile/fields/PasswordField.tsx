import { useRef, useCallback } from 'react'
import { View, TextInput } from 'react-native'
import { FormField, inputStyle as fieldStyles } from '../FormField'
import type { FieldHandle, TextInputRef } from '../types'

type Props = {
  inputRef: TextInputRef
  onRef: (ref: FieldHandle) => void
  onSubmitEditing?: () => void
}

export function PasswordField({
  inputRef,
  onRef,
  onSubmitEditing,
}: Props) {
  const valueRef = useRef('')

  const refCallback = useCallback(
    (el: View | null) => {
      if (el) onRef({ getValue: () => valueRef.current })
    },
    [onRef],
  )

  return (
    <FormField label="New password">
      <View ref={refCallback}>
        <TextInput
          ref={inputRef}
          style={fieldStyles.input}
          defaultValue=""
          onChangeText={text => { valueRef.current = text }}
          placeholder="Leave blank to keep current"
          placeholderTextColor="#9ca3af"
          /*
           * 📝 Learning: secureTextEntry is the RN equivalent of type="password".
           *    There is NO type prop on TextInput.
           *
           * ⚠️ Edge case: secureTextEntry + autoCapitalize conflict —
           *    always pair with autoCapitalize="none".
           *
           * ⚠️ Edge case: On Android, secureTextEntry disables paste from the
           *    clipboard. This is intentional security behavior but surprises
           *    users who paste from a password manager.
           *    Escape hatch: use a library like react-native-password-input
           *    that supports both secure entry and paste.
           */
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="done"
          onSubmitEditing={onSubmitEditing}
        />
      </View>
    </FormField>
  )
}
