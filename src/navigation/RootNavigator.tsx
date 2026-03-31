import React, { useEffect } from 'react';
import { View } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

import { useAuth } from '../state/auth';
import { AuthNavigator } from './AuthNavigator';
import { TabNavigator } from './TabNavigator';

export function RootNavigator() {
  const { token, isLoading } = useAuth();

  useEffect(() => {
    // Hide splash screen when authentication state has loaded
    if (!isLoading) {
      SplashScreen.hideAsync();
    }
  }, [isLoading]);

  // Optionally render a blank view while loading
  if (isLoading) {
    return <View style={{ flex: 1, backgroundColor: '#ffffff' }} />;
  }

  // The condition dynamically swaps the unauthenticated and authenticated stacks
  return token ? <TabNavigator /> : <AuthNavigator />;
}
