import { useRef, useState, useCallback } from 'react'
import { View, TextInput, StyleSheet } from 'react-native'
import { FormField, inputStyle as fieldStyles } from '../FormField'
import { CharCounter } from '../CharCounter'
import type { FieldHandle, TextInputRef } from '../types'

type Props = {
  defaultValue: string
  inputRef: TextInputRef
  onRef: (ref: FieldHandle) => void
}

export function BioField({
  defaultValue,
  inputRef,
  onRef,
}: Props) {
  const [length, setLength] = useState(defaultValue.length)
  const valueRef = useRef(defaultValue)

  const refCallback = useCallback(
    (el: View | null) => {
      if (el) onRef({ getValue: () => valueRef.current })
    },
    [onRef],
  )

  return (
    <FormField label="Bio">
      <View ref={refCallback}>
        <TextInput
          ref={inputRef}
          style={[fieldStyles.input, styles.bio]}
          defaultValue={defaultValue}
          onChangeText={text => {
            valueRef.current = text
            setLength(text.length)
          }}
          placeholder="Write something about yourself..."
          placeholderTextColor="#9ca3af"
          multiline
          numberOfLines={4}
          maxLength={256}
          /*
           * ⚠️ Edge case: multiline on Android has hidden top padding.
           *    textAlignVertical: 'top' makes text start at the top — without
           *    it, text is vertically centered inside the tall input box.
           */
          textAlignVertical="top"
          /*
           * ⚠️ Edge case: Android shows an underline on multiline inputs too.
           *    underlineColorAndroid="transparent" removes it.
           */
          // underlineColorAndroid="red"
          returnKeyType="next"
          /*
           * ⚠️ Edge case: multiline TextInput inserts a newline on Enter —
           *    it does NOT dismiss the keyboard like a single-line input.
           *    blurOnSubmit={false} allows Enter to insert a newline.
           */
          submitBehavior="newline"
        />
        <CharCounter count={length} max={256} />
      </View>
    </FormField>
  )
}

const styles = StyleSheet.create({
  bio: {
    height: 100,
    paddingTop: 11, // match paddingVertical of base input style
  },
})
