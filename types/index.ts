// Typ pro směnu
export interface Shift {
  id: string;
  date: string; // DD-MM-YYYY formát pro snadné řazení
  startTime: string; // HH:mm
  endTime: string; // HH:mm
  breakMinutes: number;
  hourlyRate: number;
  hours: number; // skutečné odpracované hodiny
  earnings: number; // výdělek za směnu
  note?: string;
  shiftType?: 'day' | 'night' | 'weekend' | 'holiday';
  createdAt: string; // timestamp pro řazení
}

// Typ pro nastavení
export interface Settings {
  hourlyRate: number;
  breakMinutes: number;
  notifications: boolean;
  theme: 'light' | 'dark';
  autoCalculate: boolean;
  // Speciální sazby
  nightRate: number;
  weekendRate: number;
  holidayRate: number;
}

// Typ pro cíle
export interface Goals {
  monthlyEarnings: number;
  monthlyHours: number;
  notificationsEnabled: boolean;
}

// Hlavní stav aplikace
export interface AppState {
  shifts: Shift[];
  settings: Settings;
  goals: Goals;
  isLoading: boolean;
}

// Typy pro akce
export type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'LOAD_SHIFTS'; payload: Shift[] }
  | { type: 'ADD_SHIFT'; payload: Shift }
  | { type: 'UPDATE_SHIFT'; payload: Shift }
  | { type: 'DELETE_SHIFT'; payload: string } // id směny
  | { type: 'UPDATE_SETTINGS'; payload: Partial<Settings> }
  | { type: 'UPDATE_GOALS'; payload: Partial<Goals> }
  | { type: 'RESET_DATA' };