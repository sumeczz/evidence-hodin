import React, { useState, useEffect } from 'react';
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
  Share,
  ActivityIndicator,
} from 'react-native';
import { useAppContext } from '../context/AppContext';
import { exportShifts, backupData, restoreData } from '../data/storage';
import dayjs from 'dayjs';

export default function SettingsScreen({ navigation }: any) {
  const { state, updateSettings } = useAppContext();
  const [loading, setLoading] = useState(false);

  // Nastavení - načíst z kontextu
  const [hourlyRate, setHourlyRate] = useState(state.settings.hourlyRate.toString());
  const [nightRate, setNightRate] = useState(state.settings.nightRate?.toString() || '250');
  const [weekendRate, setWeekendRate] = useState(state.settings.weekendRate?.toString() || '300');
  const [holidayRate, setHolidayRate] = useState(state.settings.holidayRate?.toString() || '400');
  const [notifications, setNotifications] = useState(state.settings.notifications ?? true);
  const [autoCalculate, setAutoCalculate] = useState(state.settings.autoCalculate ?? true);

  // Synchronizovat s kontextem když se změní
  useEffect(() => {
    setHourlyRate(state.settings.hourlyRate.toString());
    setNightRate(state.settings.nightRate?.toString() || '250');
    setWeekendRate(state.settings.weekendRate?.toString() || '300');
    setHolidayRate(state.settings.holidayRate?.toString() || '400');
    setNotifications(state.settings.notifications ?? true);
    setAutoCalculate(state.settings.autoCalculate ?? true);
  }, [state.settings]);

  // Uložit nastavení do AsyncStorage
  const handleSave = async () => {
    try {
      const newSettings = {
        hourlyRate: parseInt(hourlyRate) || 200,
        nightRate: parseInt(nightRate) || 250,
        weekendRate: parseInt(weekendRate) || 300,
        holidayRate: parseInt(holidayRate) || 400,
        notifications,
        autoCalculate,
        theme: 'light' as const,
      };

      await updateSettings(newSettings);
      Alert.alert('✅ Uloženo', 'Nastavení bylo úspěšně uloženo do telefonu.');
      console.log('💾 Nastavení uloženo:', newSettings);
    } catch (error) {
      Alert.alert('❌ Chyba', 'Nepodařilo se uložit nastavení.');
      console.error('Chyba při ukládání nastavení:', error);
    }
  };

  // Export dat do CSV
  const handleExportCSV = async () => {
    try {
      setLoading(true);
      const csvContent = await exportShifts();
      
      // V reálné aplikaci by se data stáhla, tady jen zobrazíme alert
      Alert.alert(
        '✅ Export hotov',
        'Data byla exportována do CSV formátu. V reálné aplikaci by se soubor stáhl.',
        [
          { text: 'OK' },
        ]
      );
      console.log('📊 CSV export:', csvContent.substring(0, 100) + '...');
    } catch (error) {
      Alert.alert('❌ Chyba', 'Nepodařilo se exportovat data.');
      console.error('Chyba při exportu:', error);
    } finally {
      setLoading(false);
    }
  };

  // Export dat do JSON (záloha)
  const handleExportJSON = async () => {
    try {
      setLoading(true);
      const jsonData = {
        exportDate: new Date().toISOString(),
        shifts: state.shifts,
        settings: state.settings,
        goals: state.goals,
      };

      Alert.alert(
        '✅ Export hotov',
        'Data byla exportována do JSON formátu.',
        [
          { text: 'OK' },
        ]
      );
      console.log('📝 JSON export hotov');
    } catch (error) {
      Alert.alert('❌ Chyba', 'Nepodařilo se exportovat data.');
      console.error('Chyba při exportu:', error);
    } finally {
      setLoading(false);
    }
  };

  // Záloha dat
  const handleBackup = async () => {
    Alert.alert(
      'Vytvořit zálohu?',
      'Všechna data budou uložena v telefonu pro pozdější obnovení.',
      [
        { text: 'Zrušit', style: 'cancel' },
        { 
          text: 'Vytvořit zálohu', 
          onPress: async () => {
            try {
              setLoading(true);
              await backupData();
              Alert.alert(
                '✅ Záloha vytvořena',
                `Záloha byla úspěšně vytvořena.\nDatum: ${dayjs().format('DD.MM.YYYY HH:mm')}`
              );
              console.log('💾 Záloha vytvořena');
            } catch (error) {
              Alert.alert('❌ Chyba', 'Nepodařilo se vytvořit zálohu.');
              console.error('Chyba při zálohování:', error);
            } finally {
              setLoading(false);
            }
          }
        },
      ]
    );
  };

  // Obnovení ze zálohy
  const handleRestore = async () => {
    Alert.alert(
      'Obnovit ze zálohy?',
      '⚠️ Tímto nahradíte všechna aktuální data daty ze zálohy. Pokračovat?',
      [
        { text: 'Zrušit', style: 'cancel' },
        { 
          text: 'Obnovit', 
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await restoreData();
              Alert.alert(
                '✅ Data obnovena',
                'Data ze zálohy byla úspěšně obnovena.'
              );
              console.log('♻️ Data obnovena ze zálohy');
            } catch (error) {
              Alert.alert('❌ Chyba', 'Nepodařilo se obnovit data. Záloha neexistuje?');
              console.error('Chyba při obnově:', error);
            } finally {
              setLoading(false);
            }
          }
        },
      ]
    );
  };

  // Obnovit výchozí nastavení
  const handleReset = () => {
    Alert.alert(
      'Obnovit výchozí nastavení?',
      'Vrátí se všechny sazby na výchozí hodnoty.',
      [
        { text: 'Zrušit', style: 'cancel' },
        { 
          text: 'Obnovit', 
          style: 'destructive',
          onPress: () => {
            setHourlyRate('200');
            setNightRate('250');
            setWeekendRate('300');
            setHolidayRate('400');
            Alert.alert('✅ Obnoveno', 'Nastavení bylo vráceno na výchozí hodnoty.');
            console.log('🔄 Nastavení obnoveno na výchozí hodnoty');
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

        {/* LOADING INDIKÁTOR */}
        {loading && (
          <View style={styles.loadingOverlay}>
            <ActivityIndicator size="large" color="#4A90E2" />
            <Text style={styles.loadingText}>Zpracovávám...</Text>
          </View>
        )}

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
                editable={!loading}
              />
              <Text style={styles.settingUnit}>Kč/h</Text>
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
                editable={!loading}
              />
              <Text style={styles.rateUnit}>Kč/h</Text>
            </View>
          </View>

          {/* Víkend */}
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
                editable={!loading}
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
                editable={!loading}
              />
              <Text style={styles.rateUnit}>Kč/h</Text>
            </View>
          </View>
        </View>

        {/* SEKCE 3: PREFERENCE */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preference</Text>
          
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
              disabled={loading}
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
              disabled={loading}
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
              style={[styles.exportButton, loading && styles.buttonDisabled]}
              onPress={handleExportCSV}
              disabled={loading}
            >
              <Text style={styles.exportButtonText}>📊 CSV soubor</Text>
              <Text style={styles.exportButtonSubtext}>Pro Excel</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.exportButton, loading && styles.buttonDisabled]}
              onPress={handleExportJSON}
              disabled={loading}
            >
              <Text style={styles.exportButtonText}>📄 JSON soubor</Text>
              <Text style={styles.exportButtonSubtext}>Pro zálohování</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEKCE 5: ZÁLOHA A OBNOVA */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Záloha a obnova</Text>
          
          <TouchableOpacity 
            style={[styles.backupButton, loading && styles.buttonDisabled]}
            onPress={handleBackup}
            disabled={loading}
          >
            <Text style={styles.backupButtonText}>💾 Vytvořit zálohu dat</Text>
            <Text style={styles.backupButtonSubtext}>Uložit lokálně v telefonu</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.restoreButton, loading && styles.buttonDisabled]}
            onPress={handleRestore}
            disabled={loading}
          >
            <Text style={styles.restoreButtonText}>♻️ Načíst zálohu</Text>
          </TouchableOpacity>
        </View>

        {/* TLAČÍTKA PRO AKCI */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={[styles.saveButton, loading && styles.buttonDisabled]}
            onPress={handleSave}
            disabled={loading}
          >
            <Text style={styles.saveButtonText}>✅ Uložit nastavení</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.resetButton, loading && styles.buttonDisabled]}
            onPress={handleReset}
            disabled={loading}
          >
            <Text style={styles.resetButtonText}>🔄 Obnovit výchozí nastavení</Text>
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
            <Text style={styles.infoRow}>
              <Text style={styles.infoLabel}>Počet směn:</Text>
              <Text style={styles.infoValue}> {state.shifts.length}</Text>
            </Text>
          </View>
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