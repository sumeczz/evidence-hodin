import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function TestStorageScreen() {
  const [storageStatus, setStorageStatus] = useState<string>('Neinicializováno');
  const [shiftsCount, setShiftsCount] = useState<number>(0);

  const testStorage = async () => {
    try {
      console.log('🧪 TEST: Začínám test storage');
      
      // 1. Vyčistíme storage
      await AsyncStorage.clear();
      console.log('✅ Storage vyčištěn');
      setStorageStatus('Storage vyčištěn');
      
      // 2. Uložíme testovací data
      const testData = [
        {
          id: '1',
          date: '2024-01-15',
          startTime: '08:00',
          endTime: '16:00',
          hours: 8,
          earnings: 1600,
          breakMinutes: 30,
          hourlyRate: 200,
          createdAt: new Date().toISOString(),
        }
      ];
      
      await AsyncStorage.setItem('@test_shifts', JSON.stringify(testData));
      console.log('✅ Testovací data uložena');
      setStorageStatus('Data uložena');
      
      // 3. Načteme data zpět
      const stored = await AsyncStorage.getItem('@test_shifts');
      console.log('📋 Načtená data:', stored);
      
      if (stored) {
        const parsed = JSON.parse(stored);
        setShiftsCount(parsed.length);
        setStorageStatus(`Načteno ${parsed.length} směn`);
      }
      
    } catch (error) {
      console.error('❌ TEST CHYBA:', error);
      setStorageStatus(`Chyba: ${error.message}`);
    }
  };

  const testOurStorage = async () => {
    try {
      console.log('🧪 TEST: Testujeme naši storage funkci');
      
      // Test saveShifts
      const { saveShifts, loadData } = require('../data/storage');
      
      const testShift = {
        id: Date.now().toString(),
        date: '2024-01-16',
        startTime: '09:00',
        endTime: '17:00',
        hours: 8,
        earnings: 1600,
        breakMinutes: 30,
        hourlyRate: 200,
        createdAt: new Date().toISOString(),
      };
      
      await saveShifts([testShift]);
      console.log('✅ saveShifts OK');
      
      const data = await loadData();
      console.log('✅ loadData OK, shifts:', data.shifts.length);
      
      setStorageStatus(`OK: ${data.shifts.length} směn`);
      setShiftsCount(data.shifts.length);
      
    } catch (error) {
      console.error('❌ TEST CHYBA v naší storage:', error);
      setStorageStatus(`Chyba: ${error.message}`);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        <Text style={styles.header}>Test Storage</Text>
        
        <View style={styles.statusBox}>
          <Text style={styles.statusTitle}>Status:</Text>
          <Text style={styles.statusText}>{storageStatus}</Text>
          <Text style={styles.shiftsCount}>Směn: {shiftsCount}</Text>
        </View>
        
        <TouchableOpacity style={styles.testButton} onPress={testStorage}>
          <Text style={styles.testButtonText}>Test AsyncStorage</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.testButton} onPress={testOurStorage}>
          <Text style={styles.testButtonText}>Test naší Storage</Text>
        </TouchableOpacity>
        
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Co testujeme:</Text>
          <Text style={styles.infoText}>
            1. Funguje AsyncStorage?{"\n"}
            2. Ukládají se naše data?{"\n"}
            3. Načítají se data zpět?{"\n"}
            4. Formát JSON je správný?
          </Text>
        </View>
        
        {/* Podívejte se do konzole v terminálu! */}
        <View style={styles.consoleBox}>
          <Text style={styles.consoleTitle}>📟 Podívejte se do konzole:</Text>
          <Text style={styles.consoleText}>
            Otevřete terminál a podívejte se na logy.{"\n"}
            Uvidíte všechny kroky ukládání.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  statusBox: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  statusText: {
    fontSize: 18,
    color: '#4A90E2',
    marginBottom: 10,
    textAlign: 'center',
  },
  shiftsCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#34C759',
  },
  testButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 15,
  },
  testButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoBox: {
    backgroundColor: '#FFF3CD',
    borderRadius: 10,
    padding: 16,
    marginVertical: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#856404',
    lineHeight: 20,
  },
  consoleBox: {
    backgroundColor: '#333',
    borderRadius: 10,
    padding: 16,
    marginTop: 20,
  },
  consoleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 8,
  },
  consoleText: {
    fontSize: 13,
    color: '#CCC',
    lineHeight: 20,
  },
});