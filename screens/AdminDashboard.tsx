import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet, TextInput, Modal, Alert } from 'react-native'
import { getMenu, setMenuItemAvailability, getOrders, addMenuItem, removeMenuItem, updateMenuItem } from '../lib/storage'

export default function AdminDashboard() {
  const [menu, setMenu] = useState<any[]>([])
  const [orders, setOrders] = useState<any[]>([])
  const [showAdd, setShowAdd] = useState(false)
  const [newName, setNewName] = useState('')
  const [newPrice, setNewPrice] = useState('')
  const [newCategory, setNewCategory] = useState('Main Dish')
  const [newStores, setNewStores] = useState<string[]>(['Food Court 1'])

  useEffect(() => { (async () => { setMenu(await getMenu()); setOrders(await getOrders()) })() }, [])

  const toggleStore = async (item: any, store: string) => {
    const newStores = item.stores.includes(store) ? item.stores.filter((s:string)=>s!==store) : [...item.stores, store]
    await setMenuItemAvailability(item.id, newStores)
    setMenu(await getMenu())
  }

  const onAddItem = async () => {
    if (!newName || !newPrice) return Alert.alert('Please provide name and price')
    const item = { name: newName, price: Number(newPrice), stores: newStores, category: newCategory, nutrients: '' }
    await addMenuItem(item)
    setMenu(await getMenu())
    setShowAdd(false)
    setNewName(''); setNewPrice(''); setNewCategory('Main Dish'); setNewStores(['Food Court 1'])
  }

  const onRemove = async (id: string) => {
    await removeMenuItem(id)
    setMenu(await getMenu())
  }

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <Text style={{ fontSize: 20, fontWeight: '800' }}>Admin Dashboard</Text>

      <TouchableOpacity style={styles.addBtn} onPress={() => setShowAdd(true)}>
        <Text style={{ color: 'white', fontWeight: '800' }}>+ Add Menu Item</Text>
      </TouchableOpacity>

      <FlatList data={menu} keyExtractor={m=>m.id} renderItem={({item})=>(
        <View style={styles.card}>
          <Text style={{ fontWeight: '800' }}>{item.name} — ₹{item.price}</Text>
          <Text style={{ color: '#666', marginTop: 6 }}>{item.category}</Text>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            <TouchableOpacity style={[styles.toggleBtn, item.stores.includes('Food Court 1') && styles.toggleActive]} onPress={()=>toggleStore(item, 'Food Court 1')}><Text style={{ color: item.stores.includes('Food Court 1') ? 'white' : '#333' }}>Food Court 1</Text></TouchableOpacity>
            <TouchableOpacity style={[styles.toggleBtn, item.stores.includes('Food Court 2') && styles.toggleActive]} onPress={()=>toggleStore(item, 'Food Court 2')}><Text style={{ color: item.stores.includes('Food Court 2') ? 'white' : '#333' }}>Food Court 2</Text></TouchableOpacity>
            <TouchableOpacity style={{ marginLeft: 'auto' }} onPress={()=>onRemove(item.id)}><Text style={{ color: 'red' }}>Remove</Text></TouchableOpacity>
          </View>
        </View>
      )} />

      <Text style={{ fontSize: 20, fontWeight: '800', marginTop: 12 }}>Orders</Text>
      <FlatList data={orders} keyExtractor={o=>o.id} renderItem={({item})=>(
        <View style={{ padding: 8, borderBottomWidth: 1, borderBottomColor: '#eee' }}>
          <Text style={{ fontWeight: '800' }}>{item.token} — {item.studentName}</Text>
          <Text>{item.items.map((i:any)=>i.name).join(', ')}</Text>
          <Text>Status: {item.paymentStatus}</Text>
        </View>
      )} />

      <Modal visible={showAdd} transparent animationType="slide">
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', padding: 16 }}>
          <View style={{ backgroundColor: 'white', padding: 16, borderRadius: 12 }}>
            <Text style={{ fontWeight: '800', fontSize: 16 }}>Add Menu Item</Text>
            <TextInput placeholder="Name" value={newName} onChangeText={setNewName} style={styles.input} />
            <TextInput placeholder="Price" value={newPrice} onChangeText={setNewPrice} keyboardType="numeric" style={styles.input} />
            <TextInput placeholder="Category" value={newCategory} onChangeText={setNewCategory} style={styles.input} />
            <View style={{ flexDirection: 'row', marginTop: 8 }}>
              <TouchableOpacity style={[styles.toggleBtn, newStores.includes('Food Court 1') && styles.toggleActive]} onPress={() => setNewStores(prev => prev.includes('Food Court 1') ? prev.filter(s=>s!=='Food Court 1') : [...prev, 'Food Court 1'])}><Text style={{ color: newStores.includes('Food Court 1') ? 'white' : '#333' }}>Food Court 1</Text></TouchableOpacity>
              <TouchableOpacity style={[styles.toggleBtn, newStores.includes('Food Court 2') && styles.toggleActive]} onPress={() => setNewStores(prev => prev.includes('Food Court 2') ? prev.filter(s=>s!=='Food Court 2') : [...prev, 'Food Court 2'])}><Text style={{ color: newStores.includes('Food Court 2') ? 'white' : '#333' }}>Food Court 2</Text></TouchableOpacity>
            </View>

            <View style={{ flexDirection: 'row', justifyContent: 'flex-end', marginTop: 12 }}>
              <TouchableOpacity style={{ marginRight: 8 }} onPress={() => setShowAdd(false)}><Text>Cancel</Text></TouchableOpacity>
              <TouchableOpacity style={styles.addBtnSmall} onPress={onAddItem}><Text style={{ color: 'white' }}>Add</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { padding: 12, marginVertical: 8, backgroundColor: 'white', borderRadius: 10 },
  toggleBtn: { padding: 8, backgroundColor: '#f3f3f3', marginRight: 8, borderRadius: 8 },
  toggleActive: { backgroundColor: '#2b8f6e' },
  addBtn: { backgroundColor: '#1f6f9a', padding: 10, borderRadius: 8, marginVertical: 12, alignSelf: 'flex-start' },
  addBtnSmall: { backgroundColor: '#2b8f6e', padding: 8, borderRadius: 8 },
  input: { borderWidth: 1, borderColor: '#eee', padding: 10, borderRadius: 8, marginTop: 8 }
})