import { Shift } from '../types';

// Ukázková data pro testování
export const sampleShifts: Shift[] = [
  {
    id: '1',
    date: '2024-01-15',
    startTime: '07:30',
    endTime: '16:00',
    breakMinutes: 30,
    hourlyRate: 200,
    hours: 8,
    earnings: 1600,
    note: 'Ranní směna',
  },
  {
    id: '2',
    date: '2024-01-14',
    startTime: '08:00',
    endTime: '16:30',
    breakMinutes: 30,
    hourlyRate: 200,
    hours: 8,
    earnings: 1600,
  },
  {
    id: '3',
    date: '2024-01-13',
    startTime: '06:00',
    endTime: '14:00',
    breakMinutes: 0,
    hourlyRate: 250, // víkendový příplatek
    hours: 8,
    earnings: 2000,
    note: 'Víkend',
  },
];

// Výchozí nastavení
export const defaultSettings = {
  hourlyRate: 200,
  notifications: false,
};