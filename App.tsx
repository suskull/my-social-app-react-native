import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'

import { TabNavigator } from './src/navigation/TabNavigator'
import { ThemeProvider } from './src/alf'

const linking: any = {
  prefixes: ['http://localhost:8081'], // or your custom scheme like myapp://
  config: {
    screens: {
      Home: {
        screens: {
          HomeMain: '',
          Demo: 'demo',
        }
      },
      Search: {
        screens: {
          SearchMain: 'search',
        }
      },
      Messages: {
        screens: {
          MessagesMain: 'messages',
        }
      },
      Notifications: {
        screens: {
          NotificationsMain: 'notifications',
        }
      },
      Profile: {
        screens: {
          ProfileMain: 'profile',
          EditProfile: 'edit',
        }
      },
    },
  },
};

export default function App() {
  return (
    <ThemeProvider theme="light">
      <SafeAreaProvider style={styles.container}>
        <NavigationContainer linking={linking}>
          <StatusBar style="dark" />
          <TabNavigator />
        </NavigationContainer>
      </SafeAreaProvider>
    </ThemeProvider>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
})
