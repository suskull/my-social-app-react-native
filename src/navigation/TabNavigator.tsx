import type { ReactNode } from 'react'
import { Platform } from 'react-native'
import { useIsFocused } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'

import { HomeScreen } from '../screens/HomeScreen'
import { SearchScreen } from '../screens/SearchScreen'
import { MessagesScreen } from '../screens/MessagesScreen'
import { NotificationsScreen } from '../screens/NotificationsScreen'
import { ProfileScreen } from '../screens/ProfileScreen'
import { EditProfileScreen } from '../screens/EditProfileScreen'
import { DemoScreen } from '../screens/DemoScreen'

const Tab = createBottomTabNavigator()
const HomeStack = createNativeStackNavigator()
const SearchStack = createNativeStackNavigator()
const MessagesStack = createNativeStackNavigator()
const NotificationsStack = createNativeStackNavigator()
const ProfileStack = createNativeStackNavigator()

// Each tab gets its own Stack Navigator.
// This allows pushing screens without destroying the tab bar,
// and ensures native-like swipe gestures per tab.

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator screenOptions={{ headerShown: false }}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} />
      <HomeStack.Screen name="Demo" component={DemoScreen} />
    </HomeStack.Navigator>
  )
}

function SearchStackNavigator() {
  return (
    <SearchStack.Navigator screenOptions={{ headerShown: false }}>
      <SearchStack.Screen name="SearchMain" component={SearchScreen} />
    </SearchStack.Navigator>
  )
}

function MessagesStackNavigator() {
  return (
    <MessagesStack.Navigator screenOptions={{ headerShown: false }}>
      <MessagesStack.Screen name="MessagesMain" component={MessagesScreen} />
    </MessagesStack.Navigator>
  )
}

function NotificationsStackNavigator() {
  return (
    <NotificationsStack.Navigator screenOptions={{ headerShown: false }}>
      <NotificationsStack.Screen name="NotificationsMain" component={NotificationsScreen} />
    </NotificationsStack.Navigator>
  )
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={{ headerShown: false }}>
      <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} />
      {/* EditProfile pushed onto the Profile stack */}
      <ProfileStack.Screen 
        name="EditProfile" 
        component={EditProfileScreen} 
        options={{
          headerShown: true,
          headerTransparent: true,
          headerTitle: 'Edit',
          headerBlurEffect: 'regular' // nice native blur
        }}
      />
    </ProfileStack.Navigator>
  )
}

function UnmountOnBlur({ children }: { children: ReactNode }) {
  const isFocused = useIsFocused()
  if (!isFocused && Platform.OS === 'web') {
    return null
  }
  return <>{children}</>
}

export function TabNavigator() {
  return (
    <Tab.Navigator
      backBehavior="initialRoute" // Avoids Android back button surprises when in nested tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#0085ff',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#fff',
          borderTopColor: '#e5e7eb',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{ title: 'Home' }}
      />
      <Tab.Screen
        name="Search"
        component={SearchStackNavigator}
        options={{ title: 'Search' }}
      />
      <Tab.Screen
        name="Messages"
        component={MessagesStackNavigator}
        options={{ title: 'Messages' }}
      />
      <Tab.Screen
        name="Notifications"
        component={NotificationsStackNavigator}
        options={{ title: 'Notifications' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStackNavigator}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  )
}
