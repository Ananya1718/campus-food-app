import React, { useEffect } from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import StudentHome from './screens/StudentHome';
import CartScreen from './screens/CartScreen';
import PaymentScreen from './screens/PaymentScreen';
import TokenScreen from './screens/TokenScreen';
import AdminLogin from './screens/AdminLogin';
import AdminDashboard from './screens/AdminDashboard';
import { CartProvider } from './hooks/useCart';
import { seedIfNeeded } from './lib/storage';
import AuthScreen from './screens/AuthScreen'
import { AuthProvider } from './hooks/useAuth'

const Stack = createNativeStackNavigator();

export default function App() {
  useEffect(() => { seedIfNeeded() }, []);

  return (
    <SafeAreaProvider style={styles.container}>
      <AuthProvider>
        <CartProvider>
          <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
              <Stack.Screen name="Home" component={HomeScreen} />
              <Stack.Screen name="Auth" component={AuthScreen} />
              <Stack.Screen name="StudentHome" component={StudentHome} />
              <Stack.Screen name="Cart" component={CartScreen} />
              <Stack.Screen name="Payment" component={PaymentScreen} />
              <Stack.Screen name="Token" component={TokenScreen} />
              <Stack.Screen name="AdminLogin" component={AdminLogin} />
              <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
            </Stack.Navigator>
          </NavigationContainer>
        </CartProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});