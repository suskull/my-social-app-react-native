import { StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { PressableDemo } from '../components/PressableDemo'

export function DemoScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <PressableDemo />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
})
