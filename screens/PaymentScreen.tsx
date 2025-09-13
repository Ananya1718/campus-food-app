import React, { useEffect, useState } from 'react'
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native'
import { updateOrderStatus, getOrders } from '../lib/storage'
import { useCart } from '../hooks/useCart'

export default function PaymentScreen({ navigation, route }: any) {
  const { orderId } = route.params
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState(false)
  const [order, setOrder] = useState<any | null>(null)
  const { clearCart } = useCart()

  useEffect(() => {
    let mounted = true
    setTimeout(async () => {
      await updateOrderStatus(orderId, 'paid')
      const all = await getOrders()
      const o = all.find((x: any) => x.id === orderId)
      if (!mounted) return
      setOrder(o)
      setLoading(false)
      setSuccess(true)
      // clear cart in client (cart persistence)
      clearCart()
      setTimeout(() => navigation.replace('Token', { orderId }), 1200)
    }, 1500)
    return () => { mounted = false }
  }, [])

  if (loading) return (
    <View style={styles.center}>
      <ActivityIndicator size="large" />
      <Text style={{ marginTop: 12 }}>Processing payment...</Text>
    </View>
  )

  return (
    <View style={styles.center}>
      {success ? (
        <View style={{ alignItems: 'center' }}>
          <Text style={{ fontSize: 48, color: '#2b8f6e' }}>✓</Text>
          <Text style={{ fontSize: 20, fontWeight: '800', marginTop: 8 }}>Order Confirmed</Text>
          <Text style={{ marginTop: 8 }}>Payment successful</Text>
          <TouchableOpacity style={styles.nextBtn} onPress={() => navigation.replace('Token', { orderId })}>
            <Text style={{ color: 'white', fontWeight: '800' }}>View Token</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text>Payment failed</Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  nextBtn: { backgroundColor: '#2b8f6e', padding: 12, borderRadius: 8, marginTop: 18 }
})