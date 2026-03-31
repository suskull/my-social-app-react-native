import { StyleSheet, View, Button } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useNavigation } from '@react-navigation/native'
import { ProfileCard } from '../components/ProfileCard'
import { useAuth } from '../state/auth'

export function ProfileScreen() {
  const navigation = useNavigation<any>()
  const { logout } = useAuth()

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={{ padding: 16, gap: 16 }}>
        <Button title="Edit Profile" onPress={() => navigation.navigate('EditProfile')} />
        <Button title="Logout" onPress={logout} color="red" />
      </View>
      <View style={styles.content}>
        <ProfileCard
          displayName="Alice Johnson"
          handle="@alice.bsky.social"
          bio="Frontend developer 🚀 Building beautiful apps with React Native. Previously at Google. Love coffee, cats, and clean code."
          avatar={require('../../assets/avatar-placeholder.png')}
          followers={2847}
          following={428}
        />
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 16,
  },
})
