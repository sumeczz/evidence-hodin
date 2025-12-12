import { useAppContext } from '../context/AppContext';
import { Shift } from '../types';
import { calculateShiftDetails } from '../utils/calculations';

export const useShifts = () => {
  const { state, addShift, updateShift, deleteShift } = useAppContext();

  // Přidání nové směny
  const handleAddShift = async (shiftData: Omit<Shift, 'id' | 'createdAt' | 'hours' | 'earnings'>) => {
    console.log('🎯 useShifts: handleAddShift voláno s daty:', shiftData);
    console.log('🎯 Aktuální počet směn v kontextu:', state.shifts.length);
    
    try {
      await addShift(shiftData);
      console.log('✅ useShifts: addShift úspěšné');
      console.log('🎯 Nový počet směn by měl být:', state.shifts.length + 1);
    } catch (error) {
      console.error('❌ useShifts: Chyba v handleAddShift:', error);
      throw error;
    }
  };

  // Aktualizace směny
  const handleUpdateShift = async (shift: Shift) => {
    await updateShift(shift);
  };

  // Smazání směny
  const handleDeleteShift = async (id: string) => {
    await deleteShift(id);
  };

  // Získání směn pro konkrétní den
  const getShiftsForDate = (date: string) => {
    return state.shifts.filter(shift => shift.date === date);
  };

  // Získání dnešních směn
  const getTodaysShifts = () => {
    const today = new Date().toISOString().split('T')[0];
    return getShiftsForDate(today);
  };

  // Výpočet statistik pro měsíc
  const getMonthlyStats = () => {
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const monthShifts = state.shifts.filter(shift => {
      const shiftDate = new Date(shift.date);
      return shiftDate.getMonth() === currentMonth && shiftDate.getFullYear() === currentYear;
    });

    const totalEarnings = monthShifts.reduce((sum, shift) => sum + shift.earnings, 0);
    const totalHours = monthShifts.reduce((sum, shift) => sum + shift.hours, 0);
    const averageHourlyRate = totalHours > 0 ? totalEarnings / totalHours : state.settings.hourlyRate;

    console.log('📈 getMonthlyStats:');
    console.log('   - Celkem směn:', monthShifts.length);
    console.log('   - Celkem výdělek:', totalEarnings);
    console.log('   - Celkem hodin:', totalHours);

    return {
      totalEarnings,
      totalHours,
      averageHourlyRate: parseFloat(averageHourlyRate.toFixed(2)),
      shiftCount: monthShifts.length,
    };
  };

  // ... existující kód

// Získání posledních X směn
const getLastShifts = (count: number = 5) => {
  console.log('📊 getLastShifts: Celkem směn:', state.shifts.length);
  // Vrátíme posledních 'count' směn (nejnovější první)
  return state.shifts.slice(0, count);
};

// Získání poslední směny (pro zpětnou kompatibilitu)
const getLastShift = () => {
  return state.shifts.length > 0 ? state.shifts[0] : null;
};

  return {
    shifts: state.shifts,
    addShift: handleAddShift,
    updateShift: handleUpdateShift,
    deleteShift: handleDeleteShift,
    getShiftsForDate,
    getTodaysShifts,
    getLastShift,
    getLastShifts,
    getMonthlyStats,
    isLoading: state.isLoading,
    reloadShifts: async () => {
      console.log('🔄 Reloading shifts...');
      // Načtení dat ze storage (stane se automaticky skrz AppContext)
    },
  };
};