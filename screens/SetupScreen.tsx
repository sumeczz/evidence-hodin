import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Switch,
} from 'react-native';

export default function SetupScreen({ navigation }: any) {
  const [hourlyRate, setHourlyRate] = useState('200');
  const [notifications, setNotifications] = useState(false);

  const handleContinue = () => {
    // Uložíme nastavení (prozatím jen přejdeme dál)
    navigation.navigate('Dashboard');
  };

  return (
    <View style={styles.container}>
      {/* Krok 1 */}
      <View style={styles.stepContainer}>
        <Text style={styles.stepNumber}>1</Text>
        <View style={styles.stepContent}>
          <Text style={styles.stepTitle}>Hodinová sazba</Text>
          <Text style={styles.stepDescription}>
            Základní mzda za hodinu práce
          </Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              value={hourlyRate}
              onChangeText={setHourlyRate}
              keyboardType="numeric"
              placeholder="Např. 200"
            />
            <Text style={styles.inputLabel}>Kč/h</Text>
          </View>
        </View>
      </View>

      {/* Krok 2 */}
      <View style={styles.stepContainer}>
        <Text style={styles.stepNumber}>2</Text>
        <View style={styles.stepContent}>
          <Text style={styles.stepTitle}>Připomenutí</Text>
          <Text style={styles.stepDescription}>
            Připomene vám zapsat směnu
          </Text>
          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Povolit notifikace</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#ddd', true: '#4A90E2' }}
            />
          </View>
        </View>
      </View>

      {/* Možnost přeskočit */}
      <TouchableOpacity 
        style={styles.skipButton}
        onPress={() => navigation.navigate('Dashboard')}
      >
        <Text style={styles.skipText}>Přeskočit nastavení</Text>
      </TouchableOpacity>

      {/* Tlačítko pokračovat */}
      <TouchableOpacity 
        style={styles.continueButton}
        onPress={handleContinue}
      >
        <Text style={styles.continueButtonText}>Pokračovat do aplikace</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    paddingTop: 40,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 30,
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#4A90E2',
    color: 'white',
    textAlign: 'center',
    lineHeight: 32,
    fontSize: 16,
    fontWeight: 'bold',
    marginRight: 15,
  },
  stepContent: {
    flex: 1,
  },
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  stepDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginRight: 10,
  },
  inputLabel: {
    fontSize: 16,
    color: '#666',
  },
  switchContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  switchLabel: {
    fontSize: 16,
    color: '#333',
  },
  skipButton: {
    padding: 15,
    alignItems: 'center',
    marginBottom: 20,
  },
  skipText: {
    color: '#666',
    fontSize: 16,
  },
  continueButton: {
    backgroundColor: '#4A90E2',
    padding: 18,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 'auto',
    marginBottom: 20,
  },
  continueButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
});