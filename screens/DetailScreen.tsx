import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useShifts } from '../hooks/useShifts';
import { useAppContext } from '../context/AppContext';
import dayjs from 'dayjs';

export default function DetailScreen({ navigation, route }: any) {
  const { updateShift, deleteShift } = useShifts();
  const { state } = useAppContext();
  
  const [shift, setShift] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  
  // Stavy pro editaci
  const [editedDate, setEditedDate] = useState('');
  const [editedStartTime, setEditedStartTime] = useState('');
  const [editedEndTime, setEditedEndTime] = useState('');
  const [editedHours, setEditedHours] = useState('');
  const [editedEarnings, setEditedEarnings] = useState('');
  const [editedNote, setEditedNote] = useState('');

  // Načtení směny podle ID z parametru
  useEffect(() => {
    const loadShift = async () => {
      const { shiftId } = route.params || {};
      console.log('🔍 DetailScreen: Načítám směnu s ID:', shiftId);
      
      if (!shiftId) {
        Alert.alert('Chyba', 'Nebylo zadáno ID směny');
        navigation.navigate('DashboardTab');
        return;
      }
      
      // Najít směnu v kontextu
      const foundShift = state.shifts.find(s => s.id === shiftId);
      
      if (!foundShift) {
        Alert.alert('Chyba', 'Směna nebyla nalezena');
        navigation.navigate('DashboardTab');
        return;
      }
      
      console.log('✅ Načtená směna:', foundShift);
      setShift(foundShift);
      
      // Naplnění stavů pro editaci
      setEditedDate(foundShift.date);
      setEditedStartTime(foundShift.startTime);
      setEditedEndTime(foundShift.endTime);
      setEditedHours(foundShift.hours.toString());
      setEditedEarnings(foundShift.earnings.toString());
      setEditedNote(foundShift.note || '');
      
      setIsLoading(false);
    };
    
    loadShift();
  }, [route.params, state.shifts]);

  // Funkce pro uložení změn
  const handleSave = async () => {
    if (!shift) return;
    
    try {
      const updatedShift = {
        ...shift,
        date: editedDate,
        startTime: editedStartTime,
        endTime: editedEndTime,
        hours: parseFloat(editedHours),
        earnings: parseInt(editedEarnings),
        note: editedNote,
      };
      
      console.log('💾 Ukládám změny:', updatedShift);
      await updateShift(updatedShift);
      
      Alert.alert('Uloženo', 'Změny byly uloženy.');
      setIsEditing(false);
      
      // Aktualizovat lokální stav
      setShift(updatedShift);
      
    } catch (error) {
      console.error('❌ Chyba při ukládání:', error);
      Alert.alert('Chyba', 'Nepodařilo se uložit změny');
    }
  };

  // Funkce pro smazání
  const handleDelete = () => {
    if (!shift) return;
    
    Alert.alert(
      'Smazat směnu',
      'Opravdu chcete smazat tuto směnu? Tuto akci nelze vrátit.',
      [
        { text: 'Zrušit', style: 'cancel' },
        { 
          text: 'Smazat', 
          style: 'destructive',
          onPress: async () => {
            try {
              console.log('🗑️ Mažu směnu s ID:', shift.id);
              await deleteShift(shift.id);
              
              Alert.alert('Smazáno', 'Směna byla odstraněna.', [
                { text: 'OK', onPress: () => navigation.navigate('DashboardTab') }
              ]);
            } catch (error) {
              console.error('❌ Chyba při mazání:', error);
              Alert.alert('Chyba', 'Nepodařilo se smazat směnu');
            }
          }
        },
      ]
    );
  };

  // Funkce pro duplikování
  const handleDuplicate = () => {
    if (!shift) return;
    
    Alert.alert(
      'Duplikovat směnu',
      'Chcete vytvořit kopii této směny?',
      [
        { text: 'Zrušit', style: 'cancel' },
        { 
          text: 'Duplikovat',
          onPress: () => {
            // TODO: Implementovat duplikaci
            Alert.alert('Info', 'Funkce duplikace bude brzy dostupná');
          }
        },
      ]
    );
  };

  // Pokud se načítá
  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4A90E2" />
          <Text style={styles.loadingText}>Načítání směny...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // Pokud směna nebyla nalezena
  if (!shift) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Směna nebyla nalezena</Text>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.navigate('DashboardTab')}
          >
            <Text style={styles.backButtonText}>Zpět</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* HLAVIČKA */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Detail směny</Text>
          <TouchableOpacity 
            style={styles.editButton}
            onPress={() => setIsEditing(!isEditing)}
          >
            <Text style={styles.editButtonText}>
              {isEditing ? 'Zrušit' : 'Upravit'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* HLAVNÍ INFORMACE */}
        <View style={styles.mainInfo}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Datum</Text>
            {isEditing ? (
              <TextInput
                style={styles.infoInput}
                value={editedDate}
                onChangeText={setEditedDate}
                placeholder="YYYY-MM-DD"
              />
            ) : (
              <Text style={styles.infoValue}>
                {dayjs(shift.date).format('D. M. YYYY')}
              </Text>
            )}
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Začátek</Text>
            {isEditing ? (
              <TextInput
                style={styles.infoInput}
                value={editedStartTime}
                onChangeText={setEditedStartTime}
                placeholder="HH:mm"
              />
            ) : (
              <Text style={styles.infoValue}>{shift.startTime}</Text>
            )}
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Konec</Text>
            {isEditing ? (
              <TextInput
                style={styles.infoInput}
                value={editedEndTime}
                onChangeText={setEditedEndTime}
                placeholder="HH:mm"
              />
            ) : (
              <Text style={styles.infoValue}>{shift.endTime}</Text>
            )}
          </View>
        </View>

        {/* ODPRACOVANÉ HODINY */}
        <View style={styles.hoursContainer}>
          <Text style={styles.hoursLabel}>Odpracované hodiny</Text>
          {isEditing ? (
            <TextInput
              style={styles.hoursInput}
              value={editedHours}
              onChangeText={setEditedHours}
              keyboardType="numeric"
            />
          ) : (
            <Text style={styles.hoursValue}>{shift.hours.toFixed(1)}h</Text>
          )}
        </View>

        {/* VÝDĚLEK */}
        <View style={styles.earningsContainer}>
          <Text style={styles.earningsLabel}>Výdělek</Text>
          {isEditing ? (
            <TextInput
              style={styles.earningsInput}
              value={editedEarnings}
              onChangeText={setEditedEarnings}
              keyboardType="numeric"
            />
          ) : (
            <Text style={styles.earningsValue}>
              {shift.earnings.toLocaleString('cs-CZ')} Kč
            </Text>
          )}
        </View>

        {/* POZNÁMKA */}
        <View style={styles.noteContainer}>
          <Text style={styles.noteLabel}>Poznámka</Text>
          {isEditing ? (
            <TextInput
              style={styles.noteInput}
              value={editedNote}
              onChangeText={setEditedNote}
              multiline
              numberOfLines={3}
              placeholder="Zde můžete přidat poznámku..."
            />
          ) : (
            <Text style={styles.noteText}>
              {shift.note || 'Žádná poznámka'}
            </Text>
          )}
        </View>

        {/* AKČNÍ TLAČÍTKA */}
        <View style={styles.actionsContainer}>
          {isEditing ? (
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Uložit změny</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={handleDuplicate}
              >
                <Text style={styles.actionButtonText}>Duplikovat</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.actionButton, styles.deleteButton]}
                onPress={handleDelete}
              >
                <Text style={[styles.actionButtonText, styles.deleteButtonText]}>
                  Smazat
                </Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        {/* INFO O SMĚNĚ */}
        <View style={styles.shiftInfo}>
          <Text style={styles.shiftInfoTitle}>Informace o směně</Text>
          <View style={styles.shiftInfoGrid}>
            <View style={styles.shiftInfoItem}>
              <Text style={styles.shiftInfoValue}>{shift.breakMinutes} min</Text>
              <Text style={styles.shiftInfoLabel}>Přestávka</Text>
            </View>
            <View style={styles.shiftInfoItem}>
              <Text style={styles.shiftInfoValue}>{shift.hourlyRate} Kč/h</Text>
              <Text style={styles.shiftInfoLabel}>Sazba</Text>
            </View>
            <View style={styles.shiftInfoItem}>
              <Text style={styles.shiftInfoValue}>
                {dayjs(shift.createdAt).format('D. M. HH:mm')}
              </Text>
              <Text style={styles.shiftInfoLabel}>Vytvořeno</Text>
            </View>
          </View>
        </View>

        {/* TLAČÍTKO ZPĚT */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation.navigate('DashboardTab')}
        >
          <Text style={styles.backButtonText}>← Zpět na přehled</Text>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: '#666',
    marginBottom: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  editButton: {
    backgroundColor: '#4A90E2',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 16,
  },
  editButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  mainInfo: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  infoLabel: {
    fontSize: 16,
    color: '#666',
    flex: 1,
  },
  infoValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'right',
  },
  infoInput: {
    fontSize: 18,
    color: '#4A90E2',
    flex: 1,
    textAlign: 'right',
    borderBottomWidth: 1,
    borderBottomColor: '#4A90E2',
    paddingVertical: 4,
  },
  hoursContainer: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  hoursLabel: {
    fontSize: 16,
    color: '#2E7D32',
    marginBottom: 10,
  },
  hoursValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  hoursInput: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2E7D32',
    borderBottomWidth: 2,
    borderBottomColor: '#2E7D32',
    textAlign: 'center',
    width: 100,
  },
  earningsContainer: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  earningsLabel: {
    fontSize: 16,
    color: '#F57C00',
    marginBottom: 10,
  },
  earningsValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F57C00',
  },
  earningsInput: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F57C00',
    borderBottomWidth: 1,
    borderBottomColor: '#F57C00',
  },
  noteContainer: {
    backgroundColor: '#F3E5F5',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  noteLabel: {
    fontSize: 16,
    color: '#7B1FA2',
    marginBottom: 10,
  },
  noteText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  noteInput: {
    fontSize: 16,
    color: '#333',
    borderWidth: 1,
    borderColor: '#7B1FA2',
    borderRadius: 8,
    padding: 12,
    textAlignVertical: 'top',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  deleteButton: {
    backgroundColor: '#FFEBEE',
    borderWidth: 1,
    borderColor: '#FFCDD2',
  },
  actionButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  deleteButtonText: {
    color: '#D32F2F',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#34C759',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  shiftInfo: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  shiftInfoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  shiftInfoGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  shiftInfoItem: {
    alignItems: 'center',
    flex: 1,
  },
  shiftInfoValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 5,
  },
  shiftInfoLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  backButton: {
    padding: 16,
    alignItems: 'center',
    marginBottom: 30,
  },
  backButtonText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: '500',
  },
});