import React, { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native'

export default function AdminLogin({ navigation }: any) {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')

  const login = () => {
    if (email === 'admin@school.edu' && pw === 'admin123') {
      navigation.navigate('AdminDashboard')
    } else {
      Alert.alert('Invalid credentials')
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Admin Login</Text>
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} />
      <TextInput placeholder="Password" secureTextEntry value={pw} onChangeText={setPw} style={styles.input} />
      <TouchableOpacity style={styles.btn} onPress={login}><Text style={{ color: 'white' }}>Login</Text></TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 12, borderRadius: 8, marginBottom: 12 },
  btn: { backgroundColor: '#1f6f9a', padding: 12, borderRadius: 8, alignItems: 'center' }
})