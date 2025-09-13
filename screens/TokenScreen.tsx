import React, { useEffect, useState } from 'react'
import { View, Text, StyleSheet, FlatList } from 'react-native'
import { getOrders } from '../lib/storage'

export default function TokenScreen({ route, navigation }: any) {
  const { orderId } = route.params
  const [order, setOrder] = useState<any | null>(null)

  useEffect(() => {
    ;(async () => {
      const all = await getOrders()
      const o = all.find((x: any) => x.id === orderId)
      setOrder(o)
    })()
  }, [])

  if (!order) return <View style={styles.center}><Text>Order not found</Text></View>

  return (
    <View style={{ flex: 1, padding: 16 }}>
      <View style={styles.header}>
        <Text style={styles.token}>{order.token}</Text>
        <View style={{ alignItems: 'center' }}>
          {order.paymentStatus === 'paid' ? (
            <Text style={{ fontSize: 48, color: '#2b8f6e' }}>✓</Text>
          ) : null}
          <Text style={{ fontWeight: '800' }}>{order.paymentStatus === 'paid' ? 'Order Confirmed' : 'Pending Payment'}</Text>
        </View>
      </View>

      <Text style={{ fontWeight: '800', marginTop: 12 }}>Student: {order.studentName}</Text>
      <Text style={{ marginTop: 8 }}>Store: {order.store}</Text>
      <Text style={{ marginTop: 8 }}>Time: {order.time || 'ASAP'}</Text>

      <Text style={{ fontWeight: '800', marginTop: 12 }}>Items</Text>
      <FlatList data={order.items} keyExtractor={(i:any)=>i.id} renderItem={({item}:any)=>(
        <View style={{ paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
          <Text>{item.name} x {item.qty} — ₹{item.price * item.qty}</Text>
          {order.notes && order.notes[item.id] ? <Text style={{ color: '#666' }}>Note: {order.notes[item.id]}</Text> : null}
        </View>
      )} />

      <Text style={{ fontWeight: '800', marginTop: 12 }}>Total: ₹{order.total}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  token: { fontSize: 36, fontWeight: '900' }
})