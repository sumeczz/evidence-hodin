import { Shift, Settings } from '../types';
import dayjs from 'dayjs';
import 'dayjs/locale/cs'; // České dny

dayjs.locale('cs');

// Výpočet rozdílu mezi dvěma časy v minutách
const calculateTimeDifference = (startTime: string, endTime: string): number => {
  const [startHour, startMinute] = startTime.split(':').map(Number);
  const [endHour, endMinute] = endTime.split(':').map(Number);
  
  let startTotal = startHour * 60 + startMinute;
  let endTotal = endHour * 60 + endMinute;
  
  // Pokud konec je dříve než začátek (přes půlnoc)
  if (endTotal < startTotal) {
    endTotal += 24 * 60;
  }
  
  return endTotal - startTotal;
};

// Určení typu směny podle data a času
const determineShiftType = (date: string, startTime: string): Shift['shiftType'] => {
  const day = dayjs(date).day(); // 0 = neděle, 6 = sobota
  const hour = parseInt(startTime.split(':')[0]);
  
  // Víkend
  if (day === 0 || day === 6) return 'weekend';
  
  // Noční směna (22:00 - 6:00)
  if (hour >= 22 || hour < 6) return 'night';
  
  // Běžná denní směna
  return 'day';
};

// Výpočet sazby podle typu směny
const calculateHourlyRate = (shiftType: Shift['shiftType'], settings: Settings): number => {
  switch (shiftType) {
    case 'night':
      return settings.nightRate;
    case 'weekend':
      return settings.weekendRate;
    case 'holiday':
      return settings.holidayRate;
    case 'day':
    default:
      return settings.hourlyRate;
  }
};

// Hlavní funkce pro výpočet směny
export const calculateShiftDetails = (
  shiftData: Omit<Shift, 'id' | 'createdAt' | 'hours' | 'earnings'>,
  settings: Settings
): Omit<Shift, 'id' | 'createdAt'> => {
  // Výpočet celkových minut
  const totalMinutes = calculateTimeDifference(shiftData.startTime, shiftData.endTime);
  
  // Odečtení přestávky
  const effectiveMinutes = Math.max(0, totalMinutes - shiftData.breakMinutes);
  
  // Převod na hodiny
  const hours = effectiveMinutes / 60;
  
  // Určení typu směny
  const shiftType = determineShiftType(shiftData.date, shiftData.startTime);
  
  // Výpočet hodinové sazby
  const hourlyRate = shiftData.hourlyRate || calculateHourlyRate(shiftType, settings);
  
  // Výpočet výdělku
  const earnings = hours * hourlyRate;
  
  return {
    ...shiftData,
    hours: parseFloat(hours.toFixed(2)),
    earnings: Math.round(earnings),
    shiftType,
    hourlyRate,
  };
};

// Statistiky
export const calculateStatistics = (shifts: Shift[]) => {
  if (shifts.length === 0) {
    return {
      totalEarnings: 0,
      totalHours: 0,
      averageHourlyRate: 0,
      shiftCount: 0,
    };
  }

  const totalEarnings = shifts.reduce((sum, shift) => sum + shift.earnings, 0);
  const totalHours = shifts.reduce((sum, shift) => sum + shift.hours, 0);
  const averageHourlyRate = totalHours > 0 ? totalEarnings / totalHours : 0;

  return {
    totalEarnings,
    totalHours,
    averageHourlyRate: parseFloat(averageHourlyRate.toFixed(2)),
    shiftCount: shifts.length,
  };
};

// Získání směn pro konkrétní den
export const getShiftsForDay = (shifts: Shift[], date: string): Shift[] => {
  return shifts.filter(shift => shift.date === date);
};

// Získání směn pro měsíc
export const getShiftsForMonth = (shifts: Shift[], year: number, month: number): Shift[] => {
  return shifts.filter(shift => {
    const shiftDate = dayjs(shift.date);
    return shiftDate.year() === year && shiftDate.month() === month;
  });
};

// Získání směn pro týden
export const getShiftsForWeek = (shifts: Shift[], startDate: string): Shift[] => {
  const start = dayjs(startDate);
  const end = start.add(6, 'day');
  
  return shifts.filter(shift => {
    const shiftDate = dayjs(shift.date);
    return shiftDate.isAfter(start.subtract(1, 'day')) && shiftDate.isBefore(end.add(1, 'day'));
  });
};

// Výpočet statistik pro den
export const calculateDayStats = (shifts: Shift[]): { hours: number; earnings: number } => {
  const hours = shifts.reduce((sum, shift) => sum + shift.hours, 0);
  const earnings = shifts.reduce((sum, shift) => sum + shift.earnings, 0);
  
  return { hours, earnings };
};

// Výpočet statistik pro měsíc
export const calculateMonthStats = (shifts: Shift[]) => {
  const totalHours = shifts.reduce((sum, shift) => sum + shift.hours, 0);
  const totalEarnings = shifts.reduce((sum, shift) => sum + shift.earnings, 0);
  const averageDaily = shifts.length > 0 ? totalEarnings / shifts.length : 0;
  
  return {
    totalHours: parseFloat(totalHours.toFixed(1)),
    totalEarnings,
    averageDaily: parseFloat(averageDaily.toFixed(0)),
    shiftCount: shifts.length,
  };
};

// Generování kalendářní mřížky
export const generateCalendarGrid = (year: number, month: number) => {
  const firstDay = dayjs().year(year).month(month).date(1);
  const daysInMonth = firstDay.daysInMonth();
  const firstDayOfWeek = firstDay.day(); // 0 = neděle, 1 = pondělí, ...
  
  const grid = [];
  let week = [];
  
  // Prázdné dny na začátku měsíce
  for (let i = 0; i < (firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1); i++) {
    week.push(0);
  }
  
  // Dny v měsíci
  for (let day = 1; day <= daysInMonth; day++) {
    week.push(day);
    
    if (week.length === 7) {
      grid.push([...week]);
      week = [];
    }
  }
  
  // Prázdné dny na konci měsíce
  if (week.length > 0) {
    while (week.length < 7) {
      week.push(0);
    }
    grid.push(week);
  }
  
  return grid;
};

// České názvy dnů
export const CZ_DAYS = ['Po', 'Út', 'St', 'Čt', 'Pá', 'So', 'Ne'];
export const CZ_MONTHS = [
  'Leden', 'Únor', 'Březen', 'Duben', 'Květen', 'Červen',
  'Červenec', 'Srpen', 'Září', 'Říjen', 'Listopad', 'Prosinec'
];