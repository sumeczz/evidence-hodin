import AsyncStorage from '@react-native-async-storage/async-storage';
import { Shift, Settings, Goals } from '../types';

// Klíče pro AsyncStorage
const STORAGE_KEYS = {
  SHIFTS: '@work_hours_shifts',
  SETTINGS: '@work_hours_settings',
  GOALS: '@work_hours_goals',
};

// Načtení dat
export const loadData = async () => {
  console.log('🔄 Načítám data z AsyncStorage');
  
  try {
    const [shiftsJson, settingsJson, goalsJson] = await Promise.all([
      AsyncStorage.getItem(STORAGE_KEYS.SHIFTS),
      AsyncStorage.getItem(STORAGE_KEYS.SETTINGS),
      AsyncStorage.getItem(STORAGE_KEYS.GOALS),
    ]);

    console.log('📊 Načteno směn:', shiftsJson ? JSON.parse(shiftsJson).length : 0);
    console.log('📊 Načteno nastavení:', settingsJson ? 'ANO' : 'NE');
    console.log('📊 Načteno cílů:', goalsJson ? 'ANO' : 'NE');

    return {
      shifts: shiftsJson ? JSON.parse(shiftsJson) : [],
      settings: settingsJson ? JSON.parse(settingsJson) : null,
      goals: goalsJson ? JSON.parse(goalsJson) : null,
    };
  } catch (error) {
    console.error('❌ Chyba při načítání dat:', error);
    return { shifts: [], settings: null, goals: null };
  }
};

// Uložení směn
export const saveShifts = async (shifts: Shift[]) => {
  console.log('🔄 Ukládám směny do AsyncStorage, počet:', shifts.length);
  
  try {
    const jsonValue = JSON.stringify(shifts);
    console.log('📝 JSON data:', jsonValue.substring(0, 200) + '...');
    
    await AsyncStorage.setItem(STORAGE_KEYS.SHIFTS, jsonValue);
    console.log('✅ Směny úspěšně uloženy:', shifts.length);
    
    // Ověření, že se uložilo
    const stored = await AsyncStorage.getItem(STORAGE_KEYS.SHIFTS);
    console.log('📋 Ověření - načteno z storage:', stored ? JSON.parse(stored).length : 0, 'směn');
    
  } catch (error) {
    console.error('❌ Chyba při ukládání směn:', error);
    throw error;
  }
};


// Uložení nastavení
export const saveSettings = async (settings: Settings) => {
  try {
    const jsonValue = JSON.stringify(settings);
    await AsyncStorage.setItem(STORAGE_KEYS.SETTINGS, jsonValue);
    console.log('Nastavení uloženo');
  } catch (error) {
    console.error('Chyba při ukládání nastavení:', error);
    throw error;
  }
};

// Uložení cílů
export const saveGoals = async (goals: Goals) => {
  try {
    const jsonValue = JSON.stringify(goals);
    await AsyncStorage.setItem(STORAGE_KEYS.GOALS, jsonValue);
    console.log('Cíle uloženy');
  } catch (error) {
    console.error('Chyba při ukládání cílů:', error);
    throw error;
  }
};

// Export dat (pro CSV/Excel)
export const exportShifts = async (): Promise<string> => {
  try {
    const shiftsJson = await AsyncStorage.getItem(STORAGE_KEYS.SHIFTS);
    const shifts: Shift[] = shiftsJson ? JSON.parse(shiftsJson) : [];
    
    // Vytvoření CSV hlavičky
    let csv = 'Datum;Začátek;Konec;Hodiny;Mzda;Poznámka\n';
    
    // Přidání dat
    shifts.forEach(shift => {
      csv += `${shift.date};${shift.startTime};${shift.endTime};${shift.hours};${shift.earnings};${shift.note || ''}\n`;
    });
    
    return csv;
  } catch (error) {
    console.error('Chyba při exportu dat:', error);
    throw error;
  }
};

// Záloha všech dat
export const backupData = async (): Promise<string> => {
  try {
    const data = await loadData();
    return JSON.stringify(data, null, 2);
  } catch (error) {
    console.error('Chyba při zálohování dat:', error);
    throw error;
  }
};

// Obnovení ze zálohy
export const restoreData = async (backupJson: string) => {
  try {
    const data = JSON.parse(backupJson);
    
    if (data.shifts) {
      await saveShifts(data.shifts);
    }
    if (data.settings) {
      await saveSettings(data.settings);
    }
    if (data.goals) {
      await saveGoals(data.goals);
    }
    
    return true;
  } catch (error) {
    console.error('Chyba při obnovování dat:', error);
    throw error;
  }
};