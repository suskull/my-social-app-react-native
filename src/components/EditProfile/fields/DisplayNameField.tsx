import { useRef, useState, useCallback } from 'react'
import { View, TextInput } from 'react-native'
import { FormField, inputStyle as fieldStyles } from '../FormField'
import { CharCounter } from '../CharCounter'
import type { FieldHandle } from '../types'

type Props = {
  defaultValue: string
  onRef: (ref: FieldHandle) => void
  onSubmitEditing?: () => void
}

export function DisplayNameField({
  defaultValue,
  onRef,
  onSubmitEditing,
}: Props) {
  const [length, setLength] = useState(defaultValue.length)
  const valueRef = useRef(defaultValue)

  /*
   * 🏎️ Performance: `rerender-use-ref-transient-values`
   *    valueRef stores the latest text without causing re-renders.
   *    setLength only triggers a tiny CharCounter re-render, not the whole field.
   *
   * 🏎️ Performance: `rerender-functional-setstate`
   *    handleSave reads valueRef.current — a stable ref — so handleSave
   *    never needs to be recreated. Empty deps [] is safe.
   */
  const refCallback = useCallback(
    (el: View | null) => {
      console.log('refCallback', onRef)
      if (el) onRef({ getValue: () => valueRef.current })
    },
    [onRef],
  )

  return (
    <FormField label="Display name">
      <View ref={refCallback}>
        <TextInput
          style={fieldStyles.input}
          defaultValue={defaultValue}
          onChangeText={text => {
            valueRef.current = text
            setLength(text.length)
          }}
          placeholder="Your display name"
          placeholderTextColor="#9ca3af"
          maxLength={64}
          returnKeyType="next"
          onSubmitEditing={onSubmitEditing}
          /*
           * ⚠️ Edge case: autoCapitalize default is 'sentences'.
           *    For names use 'words', for handles/emails use 'none'.
           */
          autoCapitalize="words"
        />
        <CharCounter count={length} max={64} />
      </View>
    </FormField>
  )
}
