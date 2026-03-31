import { useRef, useCallback } from 'react'
import { View, TextInput } from 'react-native'
import { FormField, inputStyle as fieldStyles } from '../FormField'
import type { FieldHandle, TextInputRef } from '../types'

type Props = {
  defaultValue: string
  inputRef: TextInputRef
  onRef: (ref: FieldHandle) => void
  onSubmitEditing?: () => void
}

export function WebsiteField({
  defaultValue,
  inputRef,
  onRef,
  onSubmitEditing,
}: Props) {
  const valueRef = useRef(defaultValue)

  const refCallback = useCallback(
    (el: View | null) => {
      if (el) onRef({ getValue: () => valueRef.current })
    },
    [onRef],
  )

  return (
    <FormField label="Website">
      <View ref={refCallback}>
        <TextInput
          ref={inputRef}
          style={fieldStyles.input}
          defaultValue={defaultValue}
          onChangeText={text => { valueRef.current = text }}
          placeholder="https://yoursite.com"
          placeholderTextColor="#9ca3af"
          autoCapitalize="none"
          autoCorrect={false}
          /*
           * 📝 Learning: keyboardType options:
           *    'url'           → . / : visible, space hidden on iOS
           *    'email-address' → @ and . visible
           *    'numeric'       → number pad only
           *    'phone-pad'     → dial pad
           *    'decimal-pad'   → numbers + decimal point
           *
           * ⚠️ Edge case: Android shows the space key even with keyboardType="url".
           *    Never rely on keyboardType for validation — validate in onChangeText.
           */
          keyboardType="url"
          returnKeyType="next"
          onSubmitEditing={onSubmitEditing}
        />
      </View>
    </FormField>
  )
}
