import { StatusBar } from 'expo-status-bar'
import { StyleSheet } from 'react-native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationContainer } from '@react-navigation/native'

import * as SplashScreen from 'expo-splash-screen';

import { ThemeProvider } from './src/alf'
import { AuthProvider } from './src/state/auth'
import { RootNavigator } from './src/navigation/RootNavigator'

// Prevent auto hiding splash screen during auth resolution
SplashScreen.preventAutoHideAsync();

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
        <AuthProvider>
          <NavigationContainer linking={linking}>
            <StatusBar style="dark" />
            <RootNavigator />
          </NavigationContainer>
        </AuthProvider>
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
