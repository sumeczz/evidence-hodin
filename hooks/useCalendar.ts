import { useState, useEffect } from 'react';
import { useShifts } from './useShifts';
import { 
  getShiftsForDay, 
  getShiftsForMonth, 
  getShiftsForWeek,
  calculateDayStats,
  calculateMonthStats,
  generateCalendarGrid,
  CZ_DAYS,
  CZ_MONTHS
} from '../utils/calculations';
import dayjs from 'dayjs';

export const useCalendar = () => {
  const { shifts } = useShifts();
  const [currentDate, setCurrentDate] = useState(dayjs());
  const [viewMode, setViewMode] = useState<'weekly' | 'monthly'>('monthly');
  
  // Aktuální měsíc a rok
  const currentYear = currentDate.year();
  const currentMonth = currentDate.month();
  const currentMonthName = CZ_MONTHS[currentMonth];
  
  // Generování kalendářní mřížky
  const calendarGrid = generateCalendarGrid(currentYear, currentMonth);
  
  // Směny pro aktuální měsíc
  const monthShifts = getShiftsForMonth(shifts, currentYear, currentMonth);
  
  // Směny pro aktuální týden
  const weekStart = currentDate.startOf('week').format('YYYY-MM-DD');
  const weekShifts = getShiftsForWeek(shifts, weekStart);
  
  // Statistiky měsíce
  const monthStats = calculateMonthStats(monthShifts);
  
  // Statistiky týdne
  const weekStats = calculateDayStats(weekShifts);
  
  // Získání směn pro konkrétní den
  const getDayShifts = (day: number) => {
    if (day === 0) return []; // Prázdný den
    
    const dateStr = dayjs()
      .year(currentYear)
      .month(currentMonth)
      .date(day)
      .format('YYYY-MM-DD');
    
    return getShiftsForDay(shifts, dateStr);
  };
  
  // Výpočet statistik pro den
  const getDayStats = (day: number) => {
    const dayShifts = getDayShifts(day);
    return calculateDayStats(dayShifts);
  };
  
  // Navigace v kalendáři
  const goToPreviousMonth = () => {
    setCurrentDate(currentDate.subtract(1, 'month'));
  };
  
  const goToNextMonth = () => {
    setCurrentDate(currentDate.add(1, 'month'));
  };
  
  const goToPreviousWeek = () => {
    setCurrentDate(currentDate.subtract(1, 'week'));
  };
  
  const goToNextWeek = () => {
    setCurrentDate(currentDate.add(1, 'week'));
  };
  
  const goToToday = () => {
    setCurrentDate(dayjs());
  };
  
  // Týdenní data pro zobrazení
  const getWeeklyData = () => {
    const weekDays = [];
    
    for (let i = 0; i < 7; i++) {
      const date = currentDate.startOf('week').add(i, 'day');
      const dateStr = date.format('YYYY-MM-DD');
      const dayShifts = getShiftsForDay(shifts, dateStr);
      const dayStats = calculateDayStats(dayShifts);
      
      weekDays.push({
        day: CZ_DAYS[i],
        date: date.date(),
        fullDate: dateStr,
        hours: dayStats.hours,
        earnings: dayStats.earnings,
        hasShifts: dayShifts.length > 0,
      });
    }
    
    return weekDays;
  };
  
  return {
    // Stavy
    currentDate,
    viewMode,
    currentYear,
    currentMonth: currentMonth + 1, // Pro zobrazení (1-12)
    currentMonthName,
    
    // Data
    shifts,
    monthShifts,
    weekShifts,
    calendarGrid,
    
    // Statistiky
    monthStats,
    weekStats,
    
    // Funkce
    setViewMode,
    getDayShifts,
    getDayStats,
    getWeeklyData,
    
    // Navigace
    goToPreviousMonth,
    goToNextMonth,
    goToPreviousWeek,
    goToNextWeek,
    goToToday,
    
    // Pomocné
    CZ_DAYS,
  };
};