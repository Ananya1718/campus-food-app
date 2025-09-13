import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'

export default function HomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Campus Food</Text>
      <Text style={styles.subtitle}>Welcome — choose how you'd like to continue</Text>
      <TouchableOpacity style={styles.studentButton} onPress={() => navigation.navigate('Auth')}>
        <Text style={styles.buttonText}>Continue as Student</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.adminButton} onPress={() => navigation.navigate('AdminLogin')}>
        <Text style={styles.buttonText}>Admin Login</Text>
      </TouchableOpacity>
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { fontSize: 32, fontWeight: '800', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#666', marginBottom: 24 },
  studentButton: { backgroundColor: '#2b8f6e', padding: 14, borderRadius: 10, width: '100%', marginBottom: 12 },
  adminButton: { backgroundColor: '#1f6f9a', padding: 14, borderRadius: 10, width: '100%' },
  buttonText: { color: 'white', textAlign: 'center', fontWeight: '700' },
})