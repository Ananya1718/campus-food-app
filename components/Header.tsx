import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronLeft } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function Header({
  title,
  onBack,
  right,
}: {
  title: string;
  onBack?: () => void;
  right?: React.ReactNode;
}) {
  return (
    <LinearGradient
      colors={["#ff6a00", "#ff8e53"]}
      start={[0, 0]}
      end={[1, 0]}
      style={styles.container}
    >
      <View style={styles.left}>
        {onBack ? (
          <TouchableOpacity onPress={onBack} style={styles.backButton}>
            <ChevronLeft size={22} color="#fff" />
          </TouchableOpacity>
        ) : null}
      </View>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.right}>{right}</View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 64,
    paddingTop: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  left: { width: 40 },
  right: { width: 40, alignItems: 'flex-end' },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  backButton: { padding: 6 },
});