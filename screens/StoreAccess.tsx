import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import Header from '../components/Header';
import { getMenu } from '../lib/storage';
import type { MenuItem } from '../types';

export default function StoreAccess({ navigation }: any) {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  useEffect(() => {
    (async () => {
      const m = await getMenu();
      setMenu(m);
    })();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <Header title="Store Availability" onBack={() => navigation.goBack()} />
      <FlatList data={menu} keyExtractor={(i) => i.id} contentContainerStyle={{ padding: 16 }} renderItem={({ item }) => (
        <View style={styles.row}>
          <View>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.small}>₹{item.price}</Text>
          </View>
          <View style={{ flexDirection: 'row' }}>
            {item.stores.includes('Food Court 1') && <View style={styles.badge}><Text style={styles.badgeText}>Food Court 1</Text></View>}
            {item.stores.includes('Food Court 2') && <View style={styles.badge}><Text style={styles.badgeText}>Food Court 2</Text></View>}
          </View>
        </View>
      )} ListEmptyComponent={() => <Text style={{ textAlign: 'center', marginTop: 40 }}>No menu items</Text>} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { backgroundColor: '#fff', padding: 12, borderRadius: 12, marginBottom: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { fontWeight: '700' },
  small: { color: '#666' },
  badge: { backgroundColor: '#f0f0f0', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, marginLeft: 8 },
  badgeText: { color: '#333', fontWeight: '700' },
});