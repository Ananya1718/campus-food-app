import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Alert, ScrollView } from 'react-native'
import { useCart } from '../hooks/useCart'
import { addOrder } from '../lib/storage'
import { useAuth } from '../hooks/useAuth'

export default function CartScreen({ navigation, route }: any) {
  const { items, updateQuantity, removeFromCart, notes, setNoteForItem, time, setTime, clearCart, getTotal } = useCart()
  const { user } = useAuth()
  const [localNotes, setLocalNotes] = useState<Record<string,string>>(notes || {})

  useEffect(() => setLocalNotes(notes || {}), [notes])

  const placeOrder = async () => {
    if (items.length === 0) return Alert.alert('Cart is empty')
    const selectedStore = (route && route.params && route.params.store) || 'Food Court 1'
    const payload = {
      studentName: user?.name || 'Student',
      items,
      total: getTotal(),
      store: selectedStore,
      time,
      notes: localNotes
    }
    const order = await addOrder(payload)
    // Navigate to Payment to simulate online payment
    navigation.replace('Payment', { orderId: order.id })
  }

  // generate 15-minute slots between 08:00 and 17:00
  const generateSlots = () => {
    const slots: string[] = []
    const start = 8 * 60 // minutes
    const end = 17 * 60
    for (let m = start; m <= end; m += 15) {
      const hh = Math.floor(m / 60)
      const mm = m % 60
      const ampm = hh >= 12 ? 'PM' : 'AM'
      const displayHour = hh % 12 === 0 ? 12 : hh % 12
      const label = `${String(displayHour).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${ampm}`
      slots.push(label)
    }
    return slots
  }
  const quickTimes = generateSlots()

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={items}
        keyExtractor={i => i.id}
        ListEmptyComponent={() => <Text style={{ padding: 20, textAlign: 'center' }}>Your cart is empty</Text>}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View>
                <Text style={{ fontWeight: '800' }}>{item.name}</Text>
                <Text>₹{item.price}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, Math.max(1, item.qty - 1))} style={styles.qtyBtn}><Text>-</Text></TouchableOpacity>
                  <Text style={{ marginHorizontal: 8 }}>{item.qty}</Text>
                  <TouchableOpacity onPress={() => updateQuantity(item.id, item.qty + 1)} style={styles.qtyBtn}><Text>+</Text></TouchableOpacity>
                </View>
                <TouchableOpacity onPress={() => removeFromCart(item.id)} style={{ marginTop: 8 }}><Text style={{ color: 'red' }}>Remove</Text></TouchableOpacity>
              </View>
            </View>

            <View style={{ marginTop: 10 }}>
              <Text style={{ fontWeight: '700' }}>Notes</Text>
              <TextInput value={localNotes[item.id] || ''} onChangeText={(t) => { setLocalNotes(prev => ({ ...prev, [item.id]: t })); setNoteForItem(item.id, t) }} placeholder="Special instructions" style={styles.noteInput} />
            </View>
          </View>
        )}
      />

      <View style={styles.timeBlock}>
        <Text style={{ fontWeight: '800' }}>When do you want the food?</Text>
        <ScrollView horizontal style={{ marginTop: 8 }} showsHorizontalScrollIndicator={false}>
          {quickTimes.map(t => (
            <TouchableOpacity key={t} style={[styles.timeBtn, time === t && styles.timeBtnActive]} onPress={() => setTime(t)}>
              <Text style={{ color: time === t ? 'white' : '#333' }}>{t}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.footer}>
        <Text style={{ fontWeight: '800' }}>Total: ₹{getTotal()}</Text>
        <TouchableOpacity style={styles.placeBtn} onPress={placeOrder}><Text style={{ color: 'white', fontWeight: '800' }}>Place Order</Text></TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { padding: 12, margin: 12, backgroundColor: 'white', borderRadius: 10 },
  qtyBtn: { backgroundColor: '#eee', padding: 6, borderRadius: 6 },
  noteInput: { borderWidth: 1, borderColor: '#eee', borderRadius: 8, padding: 8, marginTop: 8 },
  timeBlock: { padding: 12, borderTopWidth: 1, borderColor: '#eee' },
  timeBtn: { padding: 8, backgroundColor: '#f6f6f6', marginRight: 8, borderRadius: 8 },
  timeBtnActive: { backgroundColor: '#2b8f6e' },
  footer: { padding: 12, borderTopWidth: 1, borderColor: '#eee', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  placeBtn: { backgroundColor: '#2b8f6e', padding: 12, borderRadius: 10 },
})