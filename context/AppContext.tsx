import React, { createContext, useContext, useReducer, ReactNode, useEffect } from 'react';
import { AppState, Shift, Settings, Goals, AppAction } from '../types';
import { loadData, saveShifts, saveSettings, saveGoals } from '../data/storage';
import { calculateShiftDetails } from '../utils/calculations';

// Výchozí stav
const initialState: AppState = {
  shifts: [],
  settings: {
    hourlyRate: 200,
    breakMinutes: 30,
    notifications: true,
    theme: 'light',
    autoCalculate: true,
    nightRate: 250,
    weekendRate: 300,
    holidayRate: 400,
  },
  goals: {
    monthlyEarnings: 20000,
    monthlyHours: 160,
    notificationsEnabled: true,
  },
  isLoading: true,
};

// Reducer function
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    
    case 'LOAD_SHIFTS':
      return { ...state, shifts: action.payload, isLoading: false };
    
    case 'ADD_SHIFT':
      return { 
        ...state, 
        shifts: [action.payload, ...state.shifts] // nová směna na začátek
      };
    
    case 'UPDATE_SHIFT':
      return {
        ...state,
        shifts: state.shifts.map(shift => 
          shift.id === action.payload.id ? action.payload : shift
        ),
      };
    
    case 'DELETE_SHIFT':
      return {
        ...state,
        shifts: state.shifts.filter(shift => shift.id !== action.payload),
      };
    
    case 'UPDATE_SETTINGS':
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };
    
    case 'UPDATE_GOALS':
      return {
        ...state,
        goals: { ...state.goals, ...action.payload },
      };
    
    case 'RESET_DATA':
      return {
        ...initialState,
        isLoading: false,
      };
    
    default:
      return state;
  }
}

// Vytvoření contextu
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  addShift: (shiftData: Omit<Shift, 'id' | 'createdAt' | 'hours' | 'earnings'>) => Promise<void>;
  updateShift: (shift: Shift) => Promise<void>;
  deleteShift: (id: string) => Promise<void>;
  updateSettings: (settings: Partial<Settings>) => Promise<void>;
  updateGoals: (goals: Partial<Goals>) => Promise<void>;
  resetData: () => Promise<void>;
} | undefined>(undefined);

// Provider komponenta
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Načtení dat při startu aplikace
  useEffect(() => {
    const loadAppData = async () => {
      try {
        const data = await loadData();
        if (data.shifts) {
          dispatch({ type: 'LOAD_SHIFTS', payload: data.shifts });
        }
        if (data.settings) {
          dispatch({ type: 'UPDATE_SETTINGS', payload: data.settings });
        }
        if (data.goals) {
          dispatch({ type: 'UPDATE_GOALS', payload: data.goals });
        }
      } catch (error) {
        console.error('Chyba při načítání dat:', error);
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false });
      }
    };

    loadAppData();
  }, []);

// V funkci addShift přidejte logy:
const addShift = async (shiftData: Omit<Shift, 'id' | 'createdAt' | 'hours' | 'earnings'>) => {
  console.log('1. Začíná addShift s daty:', shiftData);
  
  try {
    // Výpočet hodin a výdělku
    console.log('2. Před výpočtem shiftDetails');
    const calculatedShift = calculateShiftDetails(shiftData, state.settings);
    console.log('3. Po výpočtu:', calculatedShift);
    
    // Vytvoření kompletní směny
    const newShift: Shift = {
      ...calculatedShift,
      id: Date.now().toString(), // Jednoduché ID
      createdAt: new Date().toISOString(),
    };
    
    console.log('4. Kompletní nová směna:', newShift);

    // Uložení do storage
    console.log('5. Před uložením do storage');
    const updatedShifts = [...state.shifts, newShift];
    await saveShifts(updatedShifts);
    console.log('6. Po uložení do storage');
    
    // Aktualizace stavu
    console.log('7. Před dispatch ADD_SHIFT');
    dispatch({ type: 'ADD_SHIFT', payload: newShift });
    console.log('8. Po dispatch');
    
  } catch (error) {
    console.error('❌ CHYBA v addShift:', error);
    throw error;
  }
};

  // Funkce pro aktualizaci směny
  const updateShift = async (shift: Shift) => {
    try {
      // Přepočítání s aktuálními nastaveními
      const calculatedShift = calculateShiftDetails(shift, state.settings);
      const updatedShift = { ...calculatedShift, id: shift.id, createdAt: shift.createdAt };
      
      // Uložení do storage
      const updatedShifts = state.shifts.map(s => 
        s.id === shift.id ? updatedShift : s
      );
      await saveShifts(updatedShifts);
      
      // Aktualizace stavu
      dispatch({ type: 'UPDATE_SHIFT', payload: updatedShift });
    } catch (error) {
      console.error('Chyba při aktualizaci směny:', error);
      throw error;
    }
  };

  // Funkce pro smazání směny
  const deleteShift = async (id: string) => {
    try {
      // Uložení do storage
      const updatedShifts = state.shifts.filter(shift => shift.id !== id);
      await saveShifts(updatedShifts);
      
      // Aktualizace stavu
      dispatch({ type: 'DELETE_SHIFT', payload: id });
    } catch (error) {
      console.error('Chyba při mazání směny:', error);
      throw error;
    }
  };

  // Funkce pro aktualizaci nastavení
  const updateSettings = async (newSettings: Partial<Settings>) => {
    try {
      const updatedSettings = { ...state.settings, ...newSettings };
      await saveSettings(updatedSettings);
      dispatch({ type: 'UPDATE_SETTINGS', payload: newSettings });
    } catch (error) {
      console.error('Chyba při aktualizaci nastavení:', error);
      throw error;
    }
  };

  // Funkce pro aktualizaci cílů
  const updateGoals = async (newGoals: Partial<Goals>) => {
    try {
      const updatedGoals = { ...state.goals, ...newGoals };
      await saveGoals(updatedGoals);
      dispatch({ type: 'UPDATE_GOALS', payload: newGoals });
    } catch (error) {
      console.error('Chyba při aktualizaci cílů:', error);
      throw error;
    }
  };

  // Funkce pro reset dat
  const resetData = async () => {
    try {
      // Smazání ze storage
      await saveShifts([]);
      await saveSettings(initialState.settings);
      await saveGoals(initialState.goals);
      
      // Aktualizace stavu
      dispatch({ type: 'RESET_DATA' });
    } catch (error) {
      console.error('Chyba při resetování dat:', error);
      throw error;
    }
  };

  const value = {
    state,
    dispatch,
    addShift,
    updateShift,
    deleteShift,
    updateSettings,
    updateGoals,
    resetData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Custom hook pro použití contextu
export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext musí být použito uvnitř AppProvider');
  }
  return context;
}