import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CountryDetails() {
  // Placeholder for country and document data
  // Replace with actual data fetching logic
  const country = { name: 'USA' };
  const documents = [
    { id: '1', name: 'Visa Application', status: 'Complete' },
    { id: '2', name: 'Acceptance Letter', status: 'Pending' },
  ];

  return (
    <ScrollView style={styles.container}>
  {/* Removed header */}
      <Text style={styles.subtitle}>Documents</Text>
      <View style={styles.documentList}>
        {documents.map(doc => (
          <View key={doc.id} style={styles.documentCard}>
            <Text style={styles.documentName}>{doc.name}</Text>
            <Text style={styles.documentStatus}>{doc.status}</Text>
          </View>
        ))}
      </View>
      {/* Add more country details features here */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#3b82f6',
    marginBottom: 12,
  },
  documentList: {
    gap: 12,
  },
  documentCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  documentName: {
    fontSize: 18,
    color: '#334155',
  },
  documentStatus: {
    fontSize: 16,
    color: '#64748b',
  },
});
