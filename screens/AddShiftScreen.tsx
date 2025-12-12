import React, { useState, useEffect } from 'react';
import { useShifts } from '../hooks/useShifts';
import { TimePickerComponent } from '../components/TimePickerComponent';
import dayjs from 'dayjs';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';

export default function AddShiftScreen({ navigation }: any) {
  // Stavy pro začátek a konec směny
  const [startTime, setStartTime] = useState('07:30');
  const [endTime, setEndTime] = useState('16:00');
  const [showStartTimePicker, setShowStartTimePicker] = useState(false);
  const [showEndTimePicker, setShowEndTimePicker] = useState(false);
const [date, setDate] = useState(dayjs().format('YYYY-MM-DD')); // SPRÁVNÝ FORMÁT
  const [workedHours, setWorkedHours] = useState('8.5');
  const [amount, setAmount] = useState('1 700');

  // Výpočet hodin a částky při změně času
  useEffect(() => {
    calculateHoursAndAmount();
  }, [startTime, endTime]);

  // Funkce pro výpočet
  const calculateHoursAndAmount = () => {
    if (!startTime || !endTime) return;

    const [startHour, startMinute] = startTime.split(':').map(Number);
    const [endHour, endMinute] = endTime.split(':').map(Number);
    
    let startTotal = startHour * 60 + startMinute;
    let endTotal = endHour * 60 + endMinute;
    
    // Pokud konec je dříve než začátek (přes půlnoc)
    if (endTotal < startTotal) {
      endTotal += 24 * 60;
    }
    
    const totalMinutes = endTotal - startTotal;
    const totalHours = (totalMinutes / 60).toFixed(1);
    
    setWorkedHours(totalHours);
    
    // Výpočet částky (200 Kč/hod)
    const calculatedAmount = Math.round(parseFloat(totalHours) * 200);
    setAmount(calculatedAmount.toLocaleString('cs-CZ'));
  };

const { addShift } = useShifts();

// Funkce pro změnu data
const handleDateChange = (days: number) => {
  const newDate = dayjs(date).add(days, 'day').format('YYYY-MM-DD');
  setDate(newDate);
};

// Otevřít dialog pro přímý výběr data
const openDatePicker = () => {
  Alert.prompt(
    'Zadejte datum',
    'Formát: YYYY-MM-DD',
    [
      { text: 'Zrušit', onPress: () => {}, style: 'cancel' },
      {
        text: 'OK',
        onPress: (inputDate?: string) => {
          if (inputDate && /^\d{4}-\d{2}-\d{2}$/.test(inputDate)) {
            // Ověřit, že je to platné datum
            if (dayjs(inputDate).isValid()) {
              setDate(inputDate);
            } else {
              Alert.alert('Chyba', 'Neplatné datum');
            }
          } else {
            Alert.alert('Chyba', 'Nesprávný formát. Použijte YYYY-MM-DD');
          }
        },
      },
    ],
    'plain-text',
    date
  );
};

const handleSave = async () => {
  try {
    const shiftData = {
      date: date, // Použijeme stav date (už ve správném formátu)
      startTime,
      endTime,
      breakMinutes: 30, // Prozatím pevně
      hourlyRate: 200, // Prozatím pevně
      note: '',
    };

    console.log('📝 Data pro uložení:', shiftData);
    
    await addShift(shiftData);
    
    Alert.alert('Uloženo', `Směna byla přidána – +${amount} Kč`, [
      { 
        text: 'OK', 
        onPress: () => {
          // Resetovat form
          setStartTime('07:30');
          setEndTime('16:00');
          setDate(dayjs().format('YYYY-MM-DD'));
          // Vrátit se do MainApp (zůstane na DashboardTab automaticky)
          navigation.goBack();
        }
      }
    ]);
  } catch (error) {
    console.error('❌ Chyba při ukládání:', error);
    Alert.alert('Chyba', 'Nepodařilo se uložit směnu');
  }
};

  // Rychlé volby pro začátek
  const quickStartButtons = [
    { label: '6:00', value: '06:00' },
    { label: '6:30', value: '06:30' },
    { label: '7:00', value: '07:00' },
    { label: '7:30', value: '07:30' },
  ];

  // Rychlé volby pro konec
  const quickEndButtons = [
    { label: '13:00', value: '13:00' },
    { label: '13:30', value: '13:30' },
    { label: '14:00', value: '14:00' },
    { label: '14:30', value: '14:30' },
  ];

  // Předdefinované směny
  const presetShifts = [
    { name: 'Ranní', start: '07:00', end: '14:30', hours: '7.5' },
    { name: 'Denní', start: '08:00', end: '16:00', hours: '8.0' },
    { name: 'Odpolední', start: '14:00', end: '22:00', hours: '8.0' },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* HLAVIČKA */}
          <Text style={styles.header}>Zápis směny</Text>

          {/* TIME PICKER KOMPONENTY */}
          <TimePickerComponent
            visible={showStartTimePicker}
            title="Vyberte čas začátku"
            onSelect={(time) => setStartTime(time)}
            onClose={() => setShowStartTimePicker(false)}
          />

          <TimePickerComponent
            visible={showEndTimePicker}
            title="Vyberte čas konce"
            onSelect={(time) => setEndTime(time)}
            onClose={() => setShowEndTimePicker(false)}
          />

          {/* SEKCE 1: ČAS ZAČÁTKU SMĚNY */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Začátek směny</Text>
            
            <TouchableOpacity 
              style={styles.timeDisplay}
              onPress={() => setShowStartTimePicker(true)}
            >
              <Text style={styles.timeInputLarge}>{startTime}</Text>
              <Text style={styles.timePickerHint}>Klepnutím otevřete výběr</Text>
            </TouchableOpacity>

            {/* Rychlé tlačítka pro začátek */}
            <Text style={styles.quickButtonsLabel}>Rychlý výběr:</Text>
            <View style={styles.quickButtons}>
              {quickStartButtons.map((button) => (
                <TouchableOpacity
                  key={button.value}
                  style={[
                    styles.quickButton,
                    startTime === button.value && styles.quickButtonActive
                  ]}
                  onPress={() => setStartTime(button.value)}
                >
                  <Text style={[
                    styles.quickButtonText,
                    startTime === button.value && styles.quickButtonTextActive
                  ]}>
                    {button.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* SEKCE 2: ČAS KONCE SMĚNY */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Konec směny</Text>
            
            <TouchableOpacity 
              style={styles.timeDisplay}
              onPress={() => setShowEndTimePicker(true)}
            >
              <Text style={styles.timeInputLarge}>{endTime}</Text>
              <Text style={styles.timePickerHint}>Klepnutím otevřete výběr</Text>
            </TouchableOpacity>

            {/* Rychlé tlačítka pro konec */}
            <Text style={styles.quickButtonsLabel}>Rychlý výběr:</Text>
            <View style={styles.quickButtons}>
              {quickEndButtons.map((button) => (
                <TouchableOpacity
                  key={button.value}
                  style={[
                    styles.quickButton,
                    endTime === button.value && styles.quickButtonActive
                  ]}
                  onPress={() => setEndTime(button.value)}
                >
                  <Text style={[
                    styles.quickButtonText,
                    endTime === button.value && styles.quickButtonTextActive
                  ]}>
                    {button.label}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* SEKCE 3: DATUM */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Datum</Text>
            <View style={styles.dateContainer}>
              <TouchableOpacity 
                style={styles.dateNavButton}
                onPress={() => handleDateChange(-1)}
              >
                <Text style={styles.dateNavButtonText}>◀ Včera</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.dateTouchable}
                onPress={openDatePicker}
              >
                <Text style={styles.dateText}>{dayjs(date).format('DD.MM.YYYY')}</Text>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.dateNavButton}
                onPress={() => handleDateChange(1)}
              >
                <Text style={styles.dateNavButtonText}>Zítra ▶</Text>
              </TouchableOpacity>
            </View>

            {/* Informace o vybraném dni */}
            <Text style={styles.dateInfo}>
              {dayjs(date).format('dddd').charAt(0).toUpperCase() + dayjs(date).format('dddd').slice(1)}
            </Text>
          </View>

          {/* SEKCE 4: VÝSLEDKY - ODPRACOVANÉ HODINY A ČÁSTKA */}
          <View style={styles.resultsSection}>
            <View style={styles.resultRow}>
              {/* Odpracované hodiny */}
              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Odpracované hodiny</Text>
                <View style={styles.resultValueContainer}>
                  <Text style={styles.resultValue}>{workedHours}</Text>
                  <Text style={styles.resultUnit}>h</Text>
                </View>
              </View>

              {/* Částka */}
              <View style={styles.resultItem}>
                <Text style={styles.resultLabel}>Částka</Text>
                <View style={styles.resultValueContainer}>
                  <Text style={styles.resultValue}>{amount}</Text>
                  <Text style={styles.resultUnit}>Kč</Text>
                </View>
              </View>
            </View>
            
            {/* Rozpis směny */}
            <View style={styles.shiftDetails}>
              <Text style={styles.shiftDetailsTitle}>Rozpis směny:</Text>
              <Text style={styles.shiftDetailsText}>
                {startTime} – {endTime} = {workedHours} hodin
              </Text>
            </View>
          </View>

          {/* HLAVNÍ TLAČÍTKO ULOŽIT */}
          <TouchableOpacity 
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>Uložit</Text>
          </TouchableOpacity>

          {/* PŘEDDEFINOVANÉ SMĚNY */}
          <View style={styles.presetShifts}>
            <Text style={styles.presetShiftsTitle}>Běžné směny</Text>
            <View style={styles.presetShiftButtons}>
              {presetShifts.map((shift, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.presetShiftButton}
                  onPress={() => {
                    setStartTime(shift.start);
                    setEndTime(shift.end);
                  }}
                >
                  <Text style={styles.presetShiftName}>{shift.name}</Text>
                  <Text style={styles.presetShiftTime}>
                    {shift.start} - {shift.end}
                  </Text>
                  <Text style={styles.presetShiftHours}>{shift.hours}h</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* INFO BOX s výpočtem */}
          <View style={styles.infoBox}>
            <Text style={styles.infoTitle}>📊 Automatický výpočet</Text>
            <Text style={styles.infoText}>
              • Zadejte začátek a konec směny{"\n"}
              • Hodiny se vypočítají automaticky{"\n"}
              • Částka: {workedHours}h × 200 Kč/h = {amount} Kč
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  section: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginBottom: 15,
  },
  timeDisplay: {
    alignItems: 'center',
    marginBottom: 20,
  },
  timeInputLarge: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4A90E2',
    textAlign: 'center',
  },
  timePickerHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 8,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  quickButtonsLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    textAlign: 'center',
  },
  quickButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  quickButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#E9ECEF',
    borderRadius: 20,
    minWidth: 70,
    alignItems: 'center',
  },
  quickButtonActive: {
    backgroundColor: '#4A90E2',
  },
  quickButtonText: {
    fontSize: 16,
    color: '#666',
  },
  quickButtonTextActive: {
    color: 'white',
    fontWeight: '500',
  },
  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateTouchable: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  dateText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#4A90E2',
  },
  dateNavButton: {
    backgroundColor: '#E9ECEF',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  dateNavButtonText: {
    color: '#4A90E2',
    fontSize: 12,
    fontWeight: '500',
  },
  dateInfo: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  resultsSection: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  resultItem: {
    flex: 1,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  resultValueContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  resultValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  resultUnit: {
    fontSize: 16,
    color: '#666',
    marginLeft: 4,
  },
  shiftDetails: {
    backgroundColor: 'rgba(46, 125, 50, 0.1)',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  shiftDetailsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#2E7D32',
    marginBottom: 5,
  },
  shiftDetailsText: {
    fontSize: 16,
    color: '#2E7D32',
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 22,
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  presetShifts: {
    marginBottom: 20,
  },
  presetShiftsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  presetShiftButtons: {
    gap: 12,
  },
  presetShiftButton: {
    backgroundColor: '#F0F7FF',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#4A90E2',
  },
  presetShiftName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4A90E2',
    marginBottom: 4,
  },
  presetShiftTime: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  presetShiftHours: {
    fontSize: 14,
    color: '#666',
  },
  infoBox: {
    backgroundColor: '#FFF3CD',
    padding: 16,
    borderRadius: 10,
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
});