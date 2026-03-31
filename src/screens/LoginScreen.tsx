import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { atoms as a, useTheme } from '../alf';
import { useAuth } from '../state/auth';

type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const t = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { login } = useAuth();

  const handleLogin = () => {
    // Mock login logic
    if (username && password) {
      login('mock-jwt-token');
    } else {
      alert('Please enter both username and password.');
    }
  };

  return (
    <SafeAreaView style={[a.flex_1, t.atoms.bg_contrast_200]}>
      <KeyboardAvoidingView
        style={[a.flex_1]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 64 : 0}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={[a.w_full, a.items_center, styles.header]}>
            <Text style={[t.atoms.text, styles.title]}>Welcome Back</Text>
            <Text style={[t.atoms.text_contrast_500, styles.subtitle]}>Log in to continue</Text>
          </View>

          <View style={[a.w_full, styles.form]}>
            <Text style={[t.atoms.text, styles.label]}>Username</Text>
            <TextInput
              style={[t.atoms.bg, t.atoms.text, styles.input]}
              placeholder="Enter your username"
              placeholderTextColor="#9ca3af"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={[t.atoms.text, styles.label]}>Password</Text>
            <TextInput
              style={[t.atoms.bg, t.atoms.text, styles.input]}
              placeholder="Enter your password"
              placeholderTextColor="#9ca3af"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Pressable
              onPress={handleLogin}
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
              <Text style={styles.buttonText}>Log In</Text>
            </Pressable>

            <View style={[a.flex_row, a.justify_center, styles.footer]}>
              <Text style={[t.atoms.text]}>Don't have an account? </Text>
              <Pressable onPress={() => navigation.navigate('Register')}>
                <Text style={[t.atoms.text, { color: t.palette.primary_500, fontWeight: 'bold' }]}>
                  Register
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
  },
  form: {
    gap: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: -8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#e2e8f0', // Adjust to theme as needed
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF', // Adjust to theme token ideally
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    marginTop: 24,
  },
});
