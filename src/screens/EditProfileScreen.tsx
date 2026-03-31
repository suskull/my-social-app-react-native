import { StyleSheet, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useHeaderHeight } from '@react-navigation/elements'
import { useIsFocused } from '@react-navigation/native'
import { EditProfile } from '../components/EditProfile'
import { useTheme } from '../alf'

export function EditProfileScreen() {
  const t = useTheme()
  // 1. Week 3 Edge Case: Header Overlapping
  // Use header height to calculate padding since we have headerTransparent: true
  const headerHeight = useHeaderHeight()
  
  // 2. Week 3 Edge Case: Memory Leaks with Background Tabs
  // Use isFocused to manually unmount heavy components when tab is hidden
  const isFocused = useIsFocused()

  if (!isFocused) {
    return <View style={[styles.container, t.atoms.bg]} />
  }

  return (
    <SafeAreaView 
      style={[styles.container, t.atoms.bg]} 
      edges={['bottom']} // Do not add safe area to top, header covers it
    >
      {/* Push content down so it doesn't render under the transparent header */}
      <View style={{ paddingTop: headerHeight, flex: 1 }}>
        <EditProfile onSave={(data) => console.log('Saved:', data)} />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
})
