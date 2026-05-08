import React from 'react';
import { View, StyleSheet, FlatList, Text, TouchableOpacity } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useExpenses } from '../providers/expenses';

export default function ExpensesList() {
  const { expenses, removeExpense } = useExpenses();
  const router = useRouter();

  const total = expenses.reduce((s, e) => s + e.amount, 0);

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText type="title">Caderneta de Gastos</ThemedText>
        <ThemedText type="subtitle">Total: R$ {total.toFixed(2)}</ThemedText>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.desc}>{item.description}</Text>
              <Text style={styles.amount}>R$ {item.amount.toFixed(2)}</Text>
            </View>
            <TouchableOpacity onPress={() => removeExpense(item.id)} style={styles.deleteBtn}>
              <Text style={{ color: '#fff' }}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <ThemedText>Nenhum gasto registrado</ThemedText>
          </View>
        )}
      />

      <TouchableOpacity style={styles.addButton} onPress={() => router.push('/(tabs)/add')}>
        <Text style={{ color: '#fff' }}>Adicionar gasto</Text>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  header: { gap: 8, marginBottom: 12 },
  item: {
    padding: 12,
    backgroundColor: '#eee',
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  desc: { fontSize: 16, fontWeight: '600' },
  amount: { fontSize: 14, color: '#333' },
  deleteBtn: { backgroundColor: '#c00', padding: 8, borderRadius: 6 },
  addButton: {
    backgroundColor: '#0a84ff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  empty: { alignItems: 'center', marginTop: 24 },
});
