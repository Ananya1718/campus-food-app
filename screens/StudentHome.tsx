import React, { useEffect, useState } from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import MenuItemCard from '../components/MenuItemCard'
import { getMenu } from '../lib/storage'
import { useCart } from '../hooks/useCart'

const STORES = ['Food Court 1', 'Food Court 2']

export default function StudentHome({ navigation }: any) {
  const [menu, setMenu] = useState<any[]>([])
  const [selectedStore, setSelectedStore] = useState(STORES[0])
  const { addToCart, getTotal } = useCart()

  useEffect(() => { (async () => { const items = await getMenu(); setMenu(items) })() }, [])

  const filtered = menu.filter(m => m.stores.includes(selectedStore))

  const onAdd = (item: any) => {
    addToCart({ id: item.id, name: item.name, price: item.price, qty: 1 })
  }

  const grouped = filtered.reduce((acc: any, it: any) => {
    acc[it.category || 'Other'] = acc[it.category || 'Other'] || []
    acc[it.category || 'Other'].push(it)
    return acc
  }, {})

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.header}>
        <Text style={styles.title}>Menu — {selectedStore}</Text>
        <View style={styles.storeRow}>
          {STORES.map(s => (
            <TouchableOpacity key={s} style={[styles.storeBtn, selectedStore === s && styles.storeBtnActive]} onPress={() => setSelectedStore(s)}>
              <Text style={{ color: selectedStore === s ? 'white' : '#333' }}>{s}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <FlatList
        data={Object.keys(grouped)}
        keyExtractor={k => k}
        renderItem={({ item: category }) => (
          <View>
            <Text style={styles.catHeader}>{category}</Text>
            {grouped[category].map((it: any) => (
              <MenuItemCard key={it.id} item={it} onAdd={onAdd} />
            ))}
          </View>
        )}
      />

      <View style={styles.cartBar}>
        <Text style={{ fontWeight: '700' }}>Total: ₹{getTotal()}</Text>
        <TouchableOpacity style={styles.cartBtn} onPress={() => navigation.navigate('Cart', { store: selectedStore })}>
          <Text style={{ color: 'white', fontWeight: '700' }}>Proceed to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  header: { padding: 16, backgroundColor: '#f6fffb' },
  title: { fontSize: 18, fontWeight: '800', marginBottom: 8 },
  storeRow: { flexDirection: 'row' },
  storeBtn: { padding: 8, marginRight: 8, borderRadius: 8, backgroundColor: '#eee' },
  storeBtnActive: { backgroundColor: '#2b8f6e', color: 'white' },
  catHeader: { fontSize: 16, fontWeight: '800', paddingHorizontal: 12, paddingTop: 12 },
  cartBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderTopWidth: 1, borderColor: '#eee' },
  cartBtn: { backgroundColor: '#2b8f6e', padding: 12, borderRadius: 10 },
})