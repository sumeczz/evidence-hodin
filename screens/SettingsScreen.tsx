import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Switch,
  Alert,
} from 'react-native';

export default function SettingsScreen({ navigation }: any) {
  // Nastavení
  const [hourlyRate, setHourlyRate] = useState('200');
  const [breakMinutes, setBreakMinutes] = useState('30');
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [notifications, setNotifications] = useState(true);
  const [autoCalculate, setAutoCalculate] = useState(true);

  // Speciální sazby
  const [nightRate, setNightRate] = useState('250');
  const [weekendRate, setWeekendRate] = useState('300');
  const [holidayRate, setHolidayRate] = useState('400');

  const handleSave = () => {
    Alert.alert('Uloženo', 'Nastavení bylo úspěšně uloženo.');
  };

  const handleExport = (format: string) => {
    Alert.alert(
      'Export dat',
      `Export dat do formátu ${format} bude připraven ke stažení.`,
      [{ text: 'OK' }]
    );
  };

  const handleBackup = () => {
    Alert.alert(
      'Záloha dat',
      'Chcete vytvořit zálohu všech dat?',
      [
        { text: 'Zrušit', style: 'cancel' },
        { 
          text: 'Vytvořit zálohu', 
          onPress: () => Alert.alert('Hotovo', 'Záloha byla vytvořena.')
        },
      ]
    );
  };

  const handleReset = () => {
    Alert.alert(
      'Obnovit výchozí nastavení',
      'Opravdu chcete obnovit výchozí hodnoty?',
      [
        { text: 'Zrušit', style: 'cancel' },
        { 
          text: 'Obnovit', 
          style: 'destructive',
          onPress: () => {
            setHourlyRate('200');
            setBreakMinutes('30');
            setNightRate('250');
            setWeekendRate('300');
            setHolidayRate('400');
            Alert.alert('Hotovo', 'Nastavení bylo obnoveno.');
          }
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* HLAVIČKA */}
        <Text style={styles.header}>Nastavení</Text>

        {/* SEKCE 1: ZÁKLADNÍ NASTAVENÍ */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Základní nastavení</Text>
          
          {/* Hodinová sazba */}
          <View style={styles.settingRow}>
            <View style={styles.settingText}>
              <Text style={styles.settingLabel}>Základní hodinová sazba</Text>
              <Text style={styles.settingDescription}>Výchozí mzda za hodinu práce</Text>
            </View>
            <View style={styles.settingInputContainer}>
              <TextInput
                style={styles.settingInput}
                value={hourlyRate}
                onChangeText={setHourlyRate}
                keyboardType="numeric"
                maxLength={4}
              />
              <Text style={styles.settingUnit}>Kč/h</Text>
            </View>
          </View>

          {/* Přestávka */}
          <View style={styles.settingRow}>
            <View style={styles.settingText}>
              <Text style={styles.settingLabel}>Délka přestávky</Text>
              <Text style={styles.settingDescription}>Výchozí délka pauzy ve směně</Text>
            </View>
            <View style={styles.settingInputContainer}>
              <TextInput
                style={styles.settingInput}
                value={breakMinutes}
                onChangeText={setBreakMinutes}
                keyboardType="numeric"
                maxLength={3}
              />
              <Text style={styles.settingUnit}>min</Text>
            </View>
          </View>
        </View>

        {/* SEKCE 2: SPECIÁLNÍ SAZBY */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Speciální sazby</Text>
          
          {/* Noční */}
          <View style={styles.rateRow}>
            <View style={styles.rateInfo}>
              <Text style={styles.rateLabel}>🌙 Noční směny</Text>
              <Text style={styles.rateDescription}>22:00 - 6:00</Text>
            </View>
            <View style={styles.rateInputContainer}>
              <TextInput
                style={styles.rateInput}
                value={nightRate}
                onChangeText={setNightRate}
                keyboardType="numeric"
                maxLength={4}
              />
              <Text style={styles.rateUnit}>Kč/h</Text>
            </View>
          </View>

          {/* Víkedn */}
          <View style={styles.rateRow}>
            <View style={styles.rateInfo}>
              <Text style={styles.rateLabel}>🎉 Víkedny</Text>
              <Text style={styles.rateDescription}>Sobota a neděle</Text>
            </View>
            <View style={styles.rateInputContainer}>
              <TextInput
                style={styles.rateInput}
                value={weekendRate}
                onChangeText={setWeekendRate}
                keyboardType="numeric"
                maxLength={4}
              />
              <Text style={styles.rateUnit}>Kč/h</Text>
            </View>
          </View>

          {/* Svátky */}
          <View style={styles.rateRow}>
            <View style={styles.rateInfo}>
              <Text style={styles.rateLabel}>🎊 Státní svátky</Text>
              <Text style={styles.rateDescription}>Oficiální sváteční dny</Text>
            </View>
            <View style={styles.rateInputContainer}>
              <TextInput
                style={styles.rateInput}
                value={holidayRate}
                onChangeText={setHolidayRate}
                keyboardType="numeric"
                maxLength={4}
              />
              <Text style={styles.rateUnit}>Kč/h</Text>
            </View>
          </View>
        </View>

        {/* SEKCE 3: PREFERENCE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preference</Text>
          
          {/* Téma */}
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceText}>
              <Text style={styles.preferenceLabel}>Téma aplikace</Text>
              <Text style={styles.preferenceDescription}>Vzhled aplikace</Text>
            </View>
            <View style={styles.themeButtons}>
              <TouchableOpacity
                style={[
                  styles.themeButton,
                  theme === 'light' && styles.themeButtonActive
                ]}
                onPress={() => setTheme('light')}
              >
                <Text style={[
                  styles.themeButtonText,
                  theme === 'light' && styles.themeButtonTextActive
                ]}>
                  Světlé
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.themeButton,
                  theme === 'dark' && styles.themeButtonActive
                ]}
                onPress={() => setTheme('dark')}
              >
                <Text style={[
                  styles.themeButtonText,
                  theme === 'dark' && styles.themeButtonTextActive
                ]}>
                  Tmavé
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Automatický výpočet */}
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceText}>
              <Text style={styles.preferenceLabel}>Automatický výpočet</Text>
              <Text style={styles.preferenceDescription}>Počítat mzdu automaticky</Text>
            </View>
            <Switch
              value={autoCalculate}
              onValueChange={setAutoCalculate}
              trackColor={{ false: '#ddd', true: '#34C759' }}
            />
          </View>

          {/* Notifikace */}
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceText}>
              <Text style={styles.preferenceLabel}>Notifikace</Text>
              <Text style={styles.preferenceDescription}>Připomenutí směn</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#ddd', true: '#34C759' }}
            />
          </View>
        </View>

        {/* SEKCE 4: EXPORT DAT */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Export dat</Text>
          <Text style={styles.exportDescription}>
            Uložte si data pro účetní nebo zaměstnavatele
          </Text>
          
          <View style={styles.exportButtons}>
            <TouchableOpacity 
              style={styles.exportButton}
              onPress={() => handleExport('PDF')}
            >
              <Text style={styles.exportButtonText}>PDF dokument</Text>
              <Text style={styles.exportButtonSubtext}>Pro tisk</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.exportButton}
              onPress={() => handleExport('CSV')}
            >
              <Text style={styles.exportButtonText}>CSV soubor</Text>
              <Text style={styles.exportButtonSubtext}>Pro Excel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.exportButton}
              onPress={() => handleExport('Excel')}
            >
              <Text style={styles.exportButtonText}>Excel tabulka</Text>
              <Text style={styles.exportButtonSubtext}>Kompletní data</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEKCE 5: ZÁLOHA A OBNOVA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Záloha a obnova</Text>
          
          <TouchableOpacity 
            style={styles.backupButton}
            onPress={handleBackup}
          >
            <Text style={styles.backupButtonText}>Vytvořit zálohu dat</Text>
            <Text style={styles.backupButtonSubtext}>Uložit do cloudu</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.restoreButton}
            onPress={() => {
              // TODO: Načíst zálohu
            }}
          >
            <Text style={styles.restoreButtonText}>Načíst zálohu</Text>
          </TouchableOpacity>
        </View>

        {/* TLAČÍTKA PRO AKCI */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>Uložit nastavení</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.resetButton}
            onPress={handleReset}
          >
            <Text style={styles.resetButtonText}>Obnovit výchozí nastavení</Text>
          </TouchableOpacity>
        </View>

        {/* INFO O APLIKACI */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>ℹ️ O aplikaci</Text>
          <View style={styles.infoContent}>
            <Text style={styles.infoRow}>
              <Text style={styles.infoLabel}>Verze:</Text>
              <Text style={styles.infoValue}> 1.0.0</Text>
            </Text>
            <Text style={styles.infoRow}>
              <Text style={styles.infoLabel}>Vytvořeno:</Text>
              <Text style={styles.infoValue}> 2024</Text>
            </Text>
            <Text style={styles.infoRow}>
              <Text style={styles.infoLabel}>Data ukládána:</Text>
              <Text style={styles.infoValue}> Lokálně v zařízení</Text>
            </Text>
          </View>
        </View>

        {/* ODKAZ NA DASHBOARD */}
        <TouchableOpacity 
          style={styles.homeButton}
          onPress={() => navigation.navigate('Dashboard')}
        >
          <Text style={styles.homeButtonText}>← Zpět na hlavní obrazovku</Text>
        </TouchableOpacity>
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
    marginBottom: 25,
    marginTop: 10,
  },
  section: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  settingText: {
    flex: 1,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 14,
    color: '#666',
  },
  settingInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingInput: {
    width: 70,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginRight: 8,
  },
  settingUnit: {
    fontSize: 14,
    color: '#666',
  },
  rateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  rateInfo: {
    flex: 1,
  },
  rateLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  rateDescription: {
    fontSize: 14,
    color: '#666',
  },
  rateInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rateInput: {
    width: 70,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 8,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
    marginRight: 8,
  },
  rateUnit: {
    fontSize: 14,
    color: '#666',
  },
  preferenceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  preferenceText: {
    flex: 1,
  },
  preferenceLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  preferenceDescription: {
    fontSize: 14,
    color: '#666',
  },
  themeButtons: {
    flexDirection: 'row',
    backgroundColor: '#E9ECEF',
    borderRadius: 20,
    padding: 4,
  },
  themeButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 16,
  },
  themeButtonActive: {
    backgroundColor: '#4A90E2',
  },
  themeButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  themeButtonTextActive: {
    color: 'white',
  },
  exportDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  exportButtons: {
    gap: 12,
  },
  exportButton: {
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#4A90E2',
    alignItems: 'center',
  },
  exportButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
    marginBottom: 4,
  },
  exportButtonSubtext: {
    fontSize: 14,
    color: '#666',
  },
  backupButton: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  backupButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 4,
  },
  backupButtonSubtext: {
    fontSize: 14,
    color: '#666',
  },
  restoreButton: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FF9800',
  },
  restoreButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F57C00',
  },
  actionButtons: {
    gap: 12,
    marginBottom: 25,
  },
  saveButton: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resetButton: {
    backgroundColor: '#FFEBEE',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  resetButtonText: {
    color: '#D32F2F',
    fontSize: 16,
    fontWeight: '500',
  },
  infoBox: {
    backgroundColor: '#F8F9FA',
    borderRadius: 10,
    padding: 16,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  infoContent: {
    gap: 8,
  },
  infoRow: {
    fontSize: 14,
  },
  infoLabel: {
    color: '#666',
    fontWeight: '500',
  },
  infoValue: {
    color: '#333',
  },
  homeButton: {
    padding: 16,
    alignItems: 'center',
    marginBottom: 30,
  },
  homeButtonText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: '500',
  },
});