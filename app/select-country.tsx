import { router } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Map removed for Expo Go compatibility

const COUNTRIES = [
  { id: '1', name: 'USA' },
  { id: '2', name: 'Canada' },
  { id: '3', name: 'UK' },
  { id: '4', name: 'Germany' },
  { id: '5', name: 'Australia' },
];

function SelectCountry() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <View style={styles.container}>
      <View style={{ height: 32 }} />
      <Text style={styles.smallTitle}>Choose a country</Text>
      {/* Map removed for Expo Go compatibility */}
      <FlatList
        data={COUNTRIES}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={selected === item.id ? [styles.countryItem, styles.selectedCountry] : styles.countryItem}
            onPress={() => setSelected(item.id)}
            activeOpacity={0.7}
          >
            <Text style={styles.countryText}>{item.name}</Text>
          </TouchableOpacity>
        )}
        style={styles.list}
      />
      <TouchableOpacity
        style={[styles.confirmButton, !selected && styles.disabledButton]}
        onPress={() => selected && router.push('/dashboard')}
        activeOpacity={selected ? 0.7 : 1}
        disabled={!selected}
      >
        <Text style={styles.confirmText}>Confirm Selection</Text>
      </TouchableOpacity>
    </View>
  );
}

export default SelectCountry;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 16,
    textAlign: 'center',
  },
  map: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    marginBottom: 16,
  },
  list: {
    marginBottom: 24,
  },
  countryItem: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  selectedCountry: {
    borderColor: '#6366f1',
    backgroundColor: '#e0e7ff',
  },
  countryText: {
    fontSize: 18,
    color: '#334155',
  },
  confirmButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
    letterSpacing: 1,
  },
  disabledButton: {
    backgroundColor: '#a5b4fc',
  },
  smallTitle: {
    fontSize: 16,
    color: '#6366f1',
    fontWeight: '600',
    marginBottom: 12,
    textAlign: 'center',
  },
});
