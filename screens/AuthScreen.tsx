import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useAuth } from '../hooks/useAuth';
import Header from '../components/Header';
import GradientButton from '../components/GradientButton';

export default function AuthScreen({ navigation }: any) {
  const { login, signup } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async () => {
    setError(null);
    setLoading(true);
    try {
      if (mode === 'login') {
        const u = await login(username, password);
        if (u.role === 'admin') {
          navigation.replace('AdminDashboard');
        } else {
          navigation.replace('StudentHome');
        }
      } else {
        const u = await signup(name, username, password);
        navigation.replace('StudentHome');
      }
    } catch (e: any) {
      setError(e.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <Header title={mode === 'login' ? 'Student Login' : 'Student Signup'} />
      <View style={styles.container}>
        {mode === 'signup' && (
          <TextInput placeholder="Full name" value={name} onChangeText={setName} style={styles.input} />
        )}
        <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} autoCapitalize="none" />
        <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
        {error ? <Text style={styles.error}>{error}</Text> : null}
        <View style={{ marginTop: 12 }}>
          <GradientButton label={loading ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'} onPress={onSubmit} />
        </View>

        <TouchableOpacity onPress={() => setMode(mode === 'login' ? 'signup' : 'login')} style={{ marginTop: 18 }}>
          <Text style={styles.switchText}>{mode === 'login' ? "Don't have an account? Sign up" : 'Already have an account? Login'}</Text>
        </TouchableOpacity>

        <View style={{ height: 24 }} />
        <TouchableOpacity onPress={() => navigation.navigate('AdminLogin')}>
          <Text style={{ color: '#666' }}>Admin? Login here</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, alignItems: 'stretch' },
  input: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginTop: 12 },
  error: { color: 'red', marginTop: 8 },
  switchText: { color: '#ff6a00', textAlign: 'center', fontWeight: '700' },
});