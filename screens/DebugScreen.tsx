import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAppContext } from '../context/AppContext';

export default function DebugScreen() {
  const { state, resetData } = useAppContext();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>🐛 Debug Kontextu</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Stav aplikace</Text>
        <Text>Načítání: {state.isLoading ? 'ANO' : 'NE'}</Text>
        <Text>Počet směn: {state.shifts.length}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Všechny směny</Text>
        {state.shifts.map((shift, index) => (
          <View key={shift.id} style={styles.shiftItem}>
            <Text>Směna #{index + 1}:</Text>
            <Text>  ID: {shift.id}</Text>
            <Text>  Datum: {shift.date}</Text>
            <Text>  Čas: {shift.startTime} - {shift.endTime}</Text>
            <Text>  Hodiny: {shift.hours}h</Text>
            <Text>  Výdělek: {shift.earnings} Kč</Text>
          </View>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nastavení</Text>
        <Text>Hodinová sazba: {state.settings.hourlyRate} Kč/h</Text>
        <Text>Přestávka: {state.settings.breakMinutes} min</Text>
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetData}>
        <Text style={styles.resetButtonText}>Resetovat všechna data</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  section: { 
    backgroundColor: '#f5f5f5', 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15 
  },
  sectionTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 10 
  },
  shiftItem: { 
    backgroundColor: '#fff', 
    padding: 10, 
    borderRadius: 5, 
    marginBottom: 10 
  },
  resetButton: { 
    backgroundColor: '#ff4444', 
    padding: 15, 
    borderRadius: 10, 
    alignItems: 'center',
    marginTop: 20
  },
  resetButtonText: { 
    color: '#fff', 
    fontWeight: 'bold' 
  },
});