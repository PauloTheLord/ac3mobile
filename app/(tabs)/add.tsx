import React, { useState } from 'react';
import { View, StyleSheet, TextInput, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useExpenses } from '../providers/expenses';

export default function AddExpense() {
  const [description, setDescription] = useState('');
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const { addExpense } = useExpenses();
  const router = useRouter();

  function onSave() {
    setError('');
    const amount = Number(value.replace(',', '.')) || 0;
    if (!description.trim()) return setError('Descrição não pode ficar vazia');
    if (amount <= 0) return setError('Valor deve ser maior que zero');

    addExpense({ description: description.trim(), amount });
    router.back();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Novo gasto</Text>

      <Text style={styles.label}>Descrição</Text>
      <TextInput value={description} onChangeText={setDescription} style={styles.input} />

      <Text style={styles.label}>Valor (R$)</Text>
      <TextInput value={value} onChangeText={setValue} style={styles.input} keyboardType="numeric" />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity style={styles.saveBtn} onPress={onSave}>
        <Text style={styles.saveText}>Salvar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: '700', marginBottom: 12 },
  label: { marginTop: 8, marginBottom: 4 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 6, padding: 8 },
  error: { color: '#b00020', marginTop: 8 },
  saveBtn: { backgroundColor: '#0a84ff', padding: 12, borderRadius: 8, marginTop: 16, alignItems: 'center' },
  saveText: { color: '#fff', fontWeight: '600' },
});
