import { useRef, useCallback } from 'react'
import { View, Text, TextInput, StyleSheet } from 'react-native'
import { FormField, inputStyle as fieldStyles } from '../FormField'
import type { FieldHandle, TextInputRef } from '../types'

type Props = {
  defaultValue: string
  inputRef: TextInputRef
  onRef: (ref: FieldHandle) => void
  onSubmitEditing?: () => void
}

// export const HandleField = memo(function HandleField({
//   defaultValue,
//   inputRef,
//   onRef,
//   onSubmitEditing,
// }: Props) {
//   const valueRef = useRef(defaultValue)

//   /*
//    * 🏎️ Performance: `rerender-use-ref-transient-values`
//    *    Handle has no char counter, so we write ONLY to a ref on change.
//    *    This field produces ZERO re-renders on every keystroke.
//    */
//   const refCallback = useCallback(
//     (el: View | null) => {
//       if (el) onRef({ getValue: () => valueRef.current })
//     },
//     [onRef],
//   )

//   return (
//     <FormField label="Handle">
//       <View ref={refCallback} style={styles.row}>
//         {/*
//          * 📝 Learning: @ prefix + TextInput side-by-side using flexDirection: 'row'.
//          *    The border lives on the container View, not the TextInput itself.
//          *    This avoids double borders where the prefix meets the input.
//          */}
//         <Text style={styles.prefix}>@</Text>
//         <TextInput
//           ref={inputRef}
//           style={[fieldStyles.input, styles.input]}
//           defaultValue={defaultValue}
//           onChangeText={text => { valueRef.current = text }}
//           placeholder="your.handle"
//           placeholderTextColor="#9ca3af"
//           /*
//            * ⚠️ Edge case: autoCapitalize must be 'none' for handles —
//            *    otherwise "alice" becomes "Alice" on sentence boundaries.
//            */
//           autoCapitalize="none"
//           autoCorrect={false}
//           /*
//            * ⚠️ Edge case: keyboardType="url" hides the space key on iOS
//            *    (handles don't have spaces). On Android the space key stays visible —
//            *    always validate the value in code, never rely on keyboard type alone.
//            */
//           keyboardType="url"
//           returnKeyType="next"
//           onSubmitEditing={onSubmitEditing}
//         />
//       </View>
//     </FormField>
//   )
// })

export const HandleField = ({
  defaultValue,
  inputRef,
  onRef,
  onSubmitEditing,
}: Props) => {
  const valueRef = useRef(defaultValue)

  /*
   * 🏎️ Performance: `rerender-use-ref-transient-values`
   *    Handle has no char counter, so we write ONLY to a ref on change.
   *    This field produces ZERO re-renders on every keystroke.
   */
  const refCallback = useCallback(
    (el: View | null) => {
      if (el) onRef({ getValue: () => valueRef.current })
    },
    [onRef],
  )

  return (
    <FormField label="Handle">
      <View ref={refCallback} style={styles.row}>
        {/*
         * 📝 Learning: @ prefix + TextInput side-by-side using flexDirection: 'row'.
         *    The border lives on the container View, not the TextInput itself.
         *    This avoids double borders where the prefix meets the input.
         */}
        <Text style={styles.prefix}>@</Text>
        <TextInput
          ref={inputRef}
          style={[fieldStyles.input, styles.input]}
          defaultValue={defaultValue}
          onChangeText={text => { valueRef.current = text }}
          placeholder="your.handle"
          placeholderTextColor="#9ca3af"
          /*
           * ⚠️ Edge case: autoCapitalize must be 'none' for handles —
           *    otherwise "alice" becomes "Alice" on sentence boundaries.
           */
          autoCapitalize="none"
          autoCorrect={false}
          /*
           * ⚠️ Edge case: keyboardType="url" hides the space key on iOS
           *    (handles don't have spaces). On Android the space key stays visible —
           *    always validate the value in code, never rely on keyboard type alone.
           */
          keyboardType="url"
          returnKeyType="next"
          onSubmitEditing={onSubmitEditing}
        />
      </View>
    </FormField>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#e5e7eb',
    borderRadius: 10,
    backgroundColor: '#fff',
    overflow: 'hidden',
  },
  prefix: {
    paddingLeft: 14,
    fontSize: 16,
    color: '#6b7280',
  },
  input: {
    flex: 1,
    borderWidth: 0, // container View handles the border
  },
})
