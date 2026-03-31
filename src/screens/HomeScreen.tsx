import { StyleSheet, ScrollView, RefreshControl, View, Button } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState, useCallback } from 'react'

import { ProfileCard } from '../components/ProfileCard'
import { useTheme } from '../alf'

import { useNavigation } from '@react-navigation/native'

export function HomeScreen() {
  const [refreshing, setRefreshing] = useState(false)
  const t = useTheme()
  const navigation = useNavigation<any>()

  const onRefresh = useCallback(() => {
    console.log('refresh')
    alert('trigger')
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
    }, 1500)
  }, [])

  return (
    <SafeAreaView style={[styles.container, t.atoms.bg_contrast_200]} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <View style={{ padding: 16 }}>
          <Button title="Go to Demo Screen" onPress={() => navigation.navigate('Demo')} />
        </View>
        <ProfileCard
          displayName="Alice Johnson"
          handle="@alice.bsky.social"
          bio="Frontend developer 🚀 Building beautiful apps with React Native. Previously at Google. Love coffee, cats, and clean code."
          avatar={require('../../assets/avatar-placeholder.png')}
          followers={2847}
          following={428}
        />
        <ProfileCard
          displayName="Bob Smith"
          handle="@bob.ts"
          bio="TypeScript enthusiast | Open source maintainer"
          avatar={require('../../assets/avatar-placeholder.png')}
          followers={1024}
          following={150}
        />
        <ProfileCard
          displayName="Charlie Brown"
          handle="@charlie.design"
          bio="UI/UX Designer creating pixel perfect interfaces."
          avatar={require('../../assets/avatar-placeholder.png')}
          followers={5000}
          following={200}
        />
        <ProfileCard
          displayName="Diana Miller"
          handle="@diana.dev"
          bio="React Native aficionado. Expo lover."
          avatar={require('../../assets/avatar-placeholder.png')}
          followers={890}
          following={321}
        />
        <ProfileCard
          displayName="Eve Walker"
          handle="@eve.codes"
          bio="Just pushing code everyday."
          avatar={require('../../assets/avatar-placeholder.png')}
          followers={430}
          following={120}
        />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    // ⚠️ Using contentContainerStyle for padding/gap
    paddingVertical: 16,
    // Gap needs RN 0.71+, which is fine for SDK 55
    gap: 16,
  },
})
