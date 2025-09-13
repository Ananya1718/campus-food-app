import React, { useState } from 'react'
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native'

export default function MenuItemCard({ item, onAdd }: any) {
  const [showNutrients, setShowNutrients] = useState(false)

  return (
    <View style={styles.card}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={styles.name}>{item.name}</Text>
          <TouchableOpacity onPress={() => setShowNutrients(true)}>
            <Text style={styles.nutrientButton}>Nutrients</Text>
          </TouchableOpacity>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.price}>₹{item.price}</Text>
          <TouchableOpacity style={styles.addBtn} onPress={() => onAdd(item)}>
            <Text style={{ color: 'white' }}>Add</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal visible={showNutrients} transparent animationType="slide">
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>{item.name} — Nutrients</Text>
            <Text style={{ marginTop: 8 }}>{item.nutrients}</Text>
            <TouchableOpacity style={styles.closeBtn} onPress={() => setShowNutrients(false)}>
              <Text style={{ color: 'white' }}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#fff', padding: 12, marginVertical: 6, marginHorizontal: 12, borderRadius: 10 },
  name: { fontSize: 16, fontWeight: '700' },
  nutrientButton: { color: '#2b8f6e', marginTop: 6, fontWeight: '700' },
  price: { fontSize: 16, fontWeight: '700' },
  addBtn: { backgroundColor: '#2b8f6e', paddingVertical: 6, paddingHorizontal: 12, borderRadius: 8, marginTop: 8 },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'center', alignItems: 'center' },
  modalCard: { backgroundColor: 'white', padding: 20, borderRadius: 12, width: '90%' },
  modalTitle: { fontSize: 18, fontWeight: '800' },
  closeBtn: { backgroundColor: '#1f6f9a', padding: 12, borderRadius: 10, marginTop: 12, alignItems: 'center' },
})