import React, { useEffect, useState } from 'react';
// Přidat refresh
import { RefreshControl } from 'react-native';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { useShifts } from '../hooks/useShifts';
import dayjs from 'dayjs';
import { useAppContext } from '../context/AppContext';

export default function DashboardScreen({ navigation }: any) {
  // Použijeme hook pro získání reálných dat
  const { getMonthlyStats, getLastShifts, shifts, isLoading, reloadShifts } = useShifts();
  const { state } = useAppContext();
  
  // Lokální stav
  const [stats, setStats] = useState({
    totalEarnings: 0,
    totalHours: 0,
    averageHourlyRate: 0,
    shiftCount: 0,
  });
  
  const [lastShifts, setLastShifts] = useState<any[]>([]);
  const [weeklyStats, setWeeklyStats] = useState({
    hours: 0,
    earnings: 0,
  });
  const [refreshing, setRefreshing] = useState(false);

  // Načtení dat při změně směn
  useEffect(() => {
    console.log('📊 Dashboard: Načítám data, počet směn:', shifts.length);
    
    // Získání statistik
    const monthlyStats = getMonthlyStats();
    setStats(monthlyStats);
    
    // Získání posledních 5 směn
    const latestShifts = getLastShifts(5);
    setLastShifts(latestShifts);
    
    // Výpočet týdenních statistik
    calculateWeeklyStats();
  }, [shifts]);

  // Výpočet týdenních statistik
  const calculateWeeklyStats = () => {
    const oneWeekAgo = dayjs().subtract(7, 'day').format('YYYY-MM-DD');
    const today = dayjs().format('YYYY-MM-DD');
    
    const weekShifts = shifts.filter(shift => {
      return shift.date >= oneWeekAgo && shift.date <= today;
    });
    
    const weeklyHours = weekShifts.reduce((sum, shift) => sum + shift.hours, 0);
    const weeklyEarnings = weekShifts.reduce((sum, shift) => sum + shift.earnings, 0);
    
    setWeeklyStats({
      hours: weeklyHours,
      earnings: weeklyEarnings,
    });
  };

  // Handler pro pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      // Reload dat ze storage
      if (reloadShifts) {
        await reloadShifts();
      }
      // Dát chvíli na vizuální efekt
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error('❌ Chyba při refreshu:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Formátování času pro zobrazení
  const formatShiftTime = (shift: any) => {
    return `${shift.startTime} - ${shift.endTime}`;
  };

  // Pokud se načítají data
  if (isLoading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#4A90E2" />
          <Text style={styles.loadingText}>Načítání dat...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView 
        style={styles.container}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#4A90E2"
            colors={['#4A90E2', '#2E7D32', '#F57C00']}
          />
        }
      >
        {/* HLAVNÍ KPI - Tento měsíc */}
        <View style={styles.mainKpi}>
          <Text style={styles.kpiLabel}>Tento měsíc</Text>
          <Text style={styles.kpiValue}>
            {stats.totalEarnings.toLocaleString('cs-CZ')} Kč
          </Text>
          <Text style={styles.kpiSubtitle}>
            {stats.shiftCount} směn • {stats.totalHours.toFixed(1)} hodin
          </Text>
        </View>

        {/* ŘADA MALÝCH KPI */}
        <View style={styles.kpiRow}>
          <View style={styles.smallKpi}>
            <Text style={styles.smallKpiLabel}>Odpracované hodiny</Text>
            <Text style={styles.smallKpiValue}>
              {stats.totalHours.toFixed(1)} h
            </Text>
          </View>
          
          <View style={styles.smallKpi}>
            <Text style={styles.smallKpiLabel}>Průměrná hodinová mzda</Text>
            <Text style={styles.smallKpiValue}>
              {stats.averageHourlyRate.toFixed(0)} Kč/h
            </Text>
          </View>
        </View>

        {/* TENTO TÝDEN */}
        <View style={styles.weekKpi}>
          <Text style={styles.weekKpiLabel}>Tento týden</Text>
          <View style={styles.weekKpiRow}>
            <Text style={styles.weekKpiValue}>
              {weeklyStats.hours.toFixed(1)} h
            </Text>
            <Text style={styles.weekKpiDivider}>/</Text>
            <Text style={styles.weekKpiValue}>
              {weeklyStats.earnings.toLocaleString('cs-CZ')} Kč
            </Text>
          </View>
        </View>

        {/* TLAČÍTKO ZAPSAT SMĚNU */}
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => navigation.navigate('AddShift')}
        >
          <Text style={styles.addButtonText}>+ Zapsat směnu</Text>
        </TouchableOpacity>

        {/* POSLEDNÍCH 5 SMĚN */}
        <View style={styles.lastShiftsContainer}>
          <View style={styles.lastShiftsHeader}>
            <Text style={styles.lastShiftsTitle}>Posledních 5 směn</Text>
            {lastShifts.length > 0 && (
              <TouchableOpacity onPress={() => navigation.navigate('Calendar')}>
                <Text style={styles.viewAllText}>Zobrazit vše</Text>
              </TouchableOpacity>
            )}
          </View>
          
          {lastShifts.length > 0 ? (
            <View style={styles.lastShiftsList}>
              {lastShifts.map((shift, index) => (
                <TouchableOpacity
                  key={shift.id}
                  style={[
                    styles.shiftItem,
                    index === lastShifts.length - 1 && styles.lastShiftItem
                  ]}
                  onPress={() => navigation.navigate('Detail', { shiftId: shift.id })}
                >
                  <View style={styles.shiftItemLeft}>
                    <Text style={styles.shiftDate}>
                      {dayjs(shift.date).format('D. M.')}
                    </Text>
                    <Text style={styles.shiftTime}>{formatShiftTime(shift)}</Text>
                  </View>
                  
                  <View style={styles.shiftItemRight}>
                    <Text style={styles.shiftHours}>{shift.hours.toFixed(1)}h</Text>
                    <Text style={styles.shiftEarnings}>
                      {shift.earnings.toLocaleString('cs-CZ')} Kč
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.noShiftsContainer}>
              <Text style={styles.noShiftsText}>Zatím nemáte žádné směny</Text>
              <TouchableOpacity 
                style={styles.addFirstShiftButton}
                onPress={() => navigation.navigate('AddShift')}
              >
                <Text style={styles.addFirstShiftText}>+ Přidat první směnu</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* MINI GRAF */}
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>Výdělek po týdnech</Text>
          <View style={styles.chart}>
            {[4000, 2000, 3000, 4500].map((value, index) => (
              <View key={index} style={styles.chartBarContainer}>
                <View style={[styles.chartBar, { height: value / 25 }]}>
                  <Text style={styles.chartBarValue}>{value.toLocaleString('cs-CZ')}</Text>
                </View>
                <Text style={styles.chartLabel}>T{index + 1}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* NOTIFIKACE */}
        {shifts.length === 0 && (
          <View style={styles.notification}>
            <Text style={styles.notificationText}>Začněte přidáním první směny!</Text>
          </View>
        )}

        {/* RYCHLÉ STATISTIKY */}
        <View style={styles.quickStats}>
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatValue}>{shifts.length}</Text>
            <Text style={styles.quickStatLabel}>celkem směn</Text>
          </View>
          
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatValue}>
              {shifts.length > 0 
                ? (stats.totalEarnings / shifts.length).toFixed(0)
                : '0'}
            </Text>
            <Text style={styles.quickStatLabel}>průměr/směnu</Text>
          </View>
          
          <View style={styles.quickStatItem}>
            <Text style={styles.quickStatValue}>
              {shifts.length > 0 
                ? (stats.totalHours / shifts.length).toFixed(1)
                : '0.0'}
            </Text>
            <Text style={styles.quickStatLabel}>hodin/směnu</Text>
          </View>
        </View>

        {/* NAVIGAČNÍ TLAČÍTKA */}
        <View style={styles.navButtons}>
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => navigation.navigate('Calendar')}
          >
            <Text style={styles.navButtonText}>📅 Kalendář</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => navigation.navigate('StatisticsTab')}
          >
            <Text style={styles.navButtonText}>📊 Statistiky</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.navButton}
            onPress={() => navigation.navigate('SettingsTab')}
          >
            <Text style={styles.navButtonText}>⚙️ Nastavení</Text>
          </TouchableOpacity>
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
    padding: 16,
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
  mainKpi: {
    backgroundColor: '#4A90E2',
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
  },
  kpiLabel: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    marginBottom: 4,
  },
  kpiValue: {
    color: 'white',
    fontSize: 36,
    fontWeight: 'bold',
  },
  kpiSubtitle: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
    marginTop: 8,
  },
  kpiRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  smallKpi: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
  },
  smallKpiLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  smallKpiValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  weekKpi: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  weekKpiLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  weekKpiRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  weekKpiValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  weekKpiDivider: {
    fontSize: 20,
    color: '#999',
    marginHorizontal: 8,
  },
  addButton: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
  },
  addButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  lastShiftsContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  lastShiftsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  lastShiftsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  viewAllText: {
    fontSize: 14,
    color: '#4A90E2',
    fontWeight: '500',
  },
  lastShiftsList: {
    gap: 12,
  },
  shiftItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#E9ECEF',
  },
  lastShiftItem: {
    borderBottomWidth: 0,
  },
  shiftItemLeft: {
    flex: 1,
  },
  shiftDate: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  shiftTime: {
    fontSize: 14,
    color: '#666',
  },
  shiftItemRight: {
    alignItems: 'flex-end',
  },
  shiftHours: {
    fontSize: 16,
    color: '#4A90E2',
    fontWeight: '600',
    marginBottom: 4,
  },
  shiftEarnings: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#34C759',
  },
  noShiftsContainer: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  noShiftsText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 15,
  },
  addFirstShiftButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  addFirstShiftText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  chartContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  chart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 150,
    paddingBottom: 30,
  },
  chartBarContainer: {
    alignItems: 'center',
    flex: 1,
  },
  chartBar: {
    backgroundColor: '#4A90E2',
    width: 30,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 4,
    minHeight: 20,
  },
  chartBarValue: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    transform: [{ rotate: '-90deg' }],
    position: 'absolute',
    top: 10,
    left: -20,
  },
  chartLabel: {
    marginTop: 8,
    color: '#666',
    fontSize: 12,
  },
  notification: {
    backgroundColor: '#FFF3CD',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  notificationText: {
    color: '#856404',
    fontSize: 14,
  },
  quickStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  quickStatItem: {
    alignItems: 'center',
    flex: 1,
  },
  quickStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 4,
  },
  quickStatLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  navButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  navButtonText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
});