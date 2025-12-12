import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
  RefreshControl,
} from 'react-native';
import { useCalendar } from '../hooks/useCalendar';
import { useShifts } from '../hooks/useShifts';
import dayjs from 'dayjs';

export default function CalendarScreen({ navigation }: any) {
  const {
    // Stavy
    viewMode,
    currentDate,
    currentMonthName,
    currentYear,
    
    // Data
    calendarGrid,
    monthShifts,
    weekShifts,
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
  } = useCalendar();
  
  const { reloadShifts } = useShifts();
  const [refreshing, setRefreshing] = useState(false);

  // Získání týdenních dat
  const weeklyData = getWeeklyData();

  // Handler pro pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    try {
      if (reloadShifts) {
        await reloadShifts();
      }
      await new Promise(resolve => setTimeout(resolve, 500));
    } catch (error) {
      console.error('❌ Chyba při refreshu:', error);
    } finally {
      setRefreshing(false);
    }
  };

  // Zpracování kliknutí na den
  const handleDayPress = (day: number) => {
    if (day === 0) return; // Prázdný den
    
    const dateStr = dayjs()
      .year(currentYear)
      .month(currentDate.month())
      .date(day)
      .format('YYYY-MM-DD');
    
    const dayShifts = getDayShifts(day);
    
    if (dayShifts.length === 0) {
      Alert.alert(
        dayjs(dateStr).format('D. M. YYYY'),
        'Tento den nemá žádné směny.',
        [
          { text: 'Zavřít', style: 'cancel' },
          { 
            text: 'Přidat směnu', 
            onPress: () => {
              // TODO: Otevřít AddShift s předvyplněným datem
              navigation.navigate('AddShift');
            }
          },
        ]
      );
    } else if (dayShifts.length === 1) {
      // Jen jedna směna → rovnou na detail
      navigation.navigate('Detail', { shiftId: dayShifts[0].id });
    } else {
      // Více směn → zobrazit výběr
      Alert.alert(
        `Směny ${dayjs(dateStr).format('D. M. YYYY')}`,
        `Na tento den máte ${dayShifts.length} směn.`,
        [
          { text: 'Zavřít', style: 'cancel' },
          ...dayShifts.map((shift, index) => ({
            text: `${shift.startTime} - ${shift.endTime} (${shift.hours}h)`,
            onPress: () => navigation.navigate('Detail', { shiftId: shift.id })
          }))
        ]
      );
    }
  };

  // Formátování čísla s mezerami
  const formatNumber = (num: number) => {
    return num.toLocaleString('cs-CZ');
  };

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
        {/* HLAVIČKA S PŘEPÍNAČEM A DATEM */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Kalendář</Text>
          
          <View style={styles.dateHeader}>
            <TouchableOpacity onPress={viewMode === 'monthly' ? goToPreviousMonth : goToPreviousWeek}>
              <Text style={styles.navArrow}>←</Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={goToToday} style={styles.todayButton}>
              <Text style={styles.todayButtonText}>
                {viewMode === 'monthly' 
                  ? `${currentMonthName} ${currentYear}`
                  : `${currentDate.format('D. M.')} - ${currentDate.add(6, 'day').format('D. M. YYYY')}`
                }
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={viewMode === 'monthly' ? goToNextMonth : goToNextWeek}>
              <Text style={styles.navArrow}>→</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.toggleContainer}>
            <TouchableOpacity
              style={[
                styles.toggleButton,
                viewMode === 'weekly' && styles.toggleButtonActive
              ]}
              onPress={() => setViewMode('weekly')}
            >
              <Text style={[
                styles.toggleButtonText,
                viewMode === 'weekly' && styles.toggleButtonTextActive
              ]}>
                Týdenní
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.toggleButton,
                viewMode === 'monthly' && styles.toggleButtonActive
              ]}
              onPress={() => setViewMode('monthly')}
            >
              <Text style={[
                styles.toggleButtonText,
                viewMode === 'monthly' && styles.toggleButtonTextActive
              ]}>
                Měsíční
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* STATISTIKY */}
        <View style={styles.statsContainer}>
          <Text style={styles.statsTitle}>
            {viewMode === 'monthly' ? 'Měsíční přehled' : 'Týdenní přehled'}
          </Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {viewMode === 'monthly' ? monthStats.shiftCount : weekShifts.length}
              </Text>
              <Text style={styles.statLabel}>směn</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {viewMode === 'monthly' ? monthStats.totalHours.toFixed(1) : weekStats.hours.toFixed(1)}
              </Text>
              <Text style={styles.statLabel}>hodin</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {formatNumber(viewMode === 'monthly' ? monthStats.totalEarnings : weekStats.earnings)}
              </Text>
              <Text style={styles.statLabel}>Kč</Text>
            </View>
          </View>
        </View>

        {/* TÝDENNÍ POHLED */}
        {viewMode === 'weekly' && (
          <View style={styles.weeklyView}>
            <View style={styles.weekDays}>
              {weeklyData.map((day, index) => (
                <View key={index} style={styles.dayColumn}>
                  <Text style={styles.dayName}>{day.day}</Text>
                  <TouchableOpacity
                    style={[
                      styles.dayDate,
                      day.hasShifts && styles.dayWithShift
                    ]}
                    onPress={() => {
                      const dayShifts = getDayShifts(day.date);
                      if (dayShifts.length > 0) {
                        handleDayPress(day.date);
                      } else {
                        Alert.alert(
                          'Žádné směny',
                          `Na ${day.date}. ${currentMonthName} nemáte zapsané směny.`,
                          [
                            { text: 'Zavřít' },
                            { 
                              text: 'Přidat směnu', 
                              onPress: () => navigation.navigate('AddShift')
                            }
                          ]
                        );
                      }
                    }}
                  >
                    <Text style={[
                      styles.dayDateText,
                      day.hasShifts && styles.dayDateTextWithShift
                    ]}>
                      {day.date}
                    </Text>
                    {day.hasShifts && (
                      <View style={styles.dayIndicator}>
                        <Text style={styles.dayIndicatorText}>
                          {day.hours.toFixed(0)}h
                        </Text>
                      </View>
                    )}
                  </TouchableOpacity>
                  {day.hasShifts && (
                    <Text style={styles.dayEarnings}>
                      {formatNumber(day.earnings)} Kč
                    </Text>
                  )}
                </View>
              ))}
            </View>
          </View>
        )}

        {/* MĚSÍČNÍ POHLED */}
        {viewMode === 'monthly' && (
          <View style={styles.monthlyView}>
            {/* HLAVIČKA DNY V TÝDNU */}
            <View style={styles.monthHeader}>
              {CZ_DAYS.map((day, index) => (
                <Text key={index} style={styles.monthDayHeader}>
                  {day}
                </Text>
              ))}
            </View>

            {/* KALENDÁŘNÍ MŘÍŽKA */}
            <View style={styles.calendarGrid}>
              {calendarGrid.map((week, weekIndex) => (
                <View key={weekIndex} style={styles.calendarWeek}>
                  {week.map((date, dayIndex) => {
                    const dayStats = date > 0 ? getDayStats(date) : { hours: 0, earnings: 0 };
                    const hasShifts = dayStats.hours > 0;
                    const isToday = date === dayjs().date() && 
                                   currentDate.month() === dayjs().month() &&
                                   currentYear === dayjs().year();
                    
                    return (
                      <TouchableOpacity
                        key={`${weekIndex}-${dayIndex}`}
                        style={[
                          styles.calendarDay,
                          hasShifts && styles.calendarDayWithShift,
                          isToday && styles.calendarDayToday,
                          date === 0 && styles.calendarDayEmpty
                        ]}
                        onPress={() => date > 0 && handleDayPress(date)}
                        disabled={date === 0}
                      >
                        {date > 0 && (
                          <>
                            <Text style={[
                              styles.calendarDayText,
                              hasShifts && styles.calendarDayTextWithShift,
                              isToday && styles.calendarDayTextToday
                            ]}>
                              {date}
                            </Text>
                            {hasShifts && (
                              <View style={styles.calendarDayIndicator}>
                                <Text style={styles.calendarDayIndicatorText}>
                                  {dayStats.hours.toFixed(0)}h
                                </Text>
                              </View>
                            )}
                          </>
                        )}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ))}
            </View>

            {/* LEGENDA */}
            <View style={styles.legend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#4CAF50' }]} />
                <Text style={styles.legendText}>Směny</Text>
              </View>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#2196F3' }]} />
                <Text style={styles.legendText}>Dnes</Text>
              </View>
            </View>
          </View>
        )}

        {/* RYCHLÉ AKCE */}
        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickActionButton}
            onPress={() => navigation.navigate('AddShift')}
          >
            <Text style={styles.quickActionText}>+ Přidat směnu</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.quickActionButton, styles.secondaryButton]}
            onPress={() => navigation.navigate('StatisticsTab')}
          >
            <Text style={[styles.quickActionText, styles.secondaryButtonText]}>
              📊 Podrobné statistiky
            </Text>
          </TouchableOpacity>
        </View>

        {/* NÁPOVĚDA */}
        <View style={styles.helpBox}>
          <Text style={styles.helpTitle}>📅 Jak pracovat s kalendářem</Text>
          <Text style={styles.helpText}>
            • Klikněte na den pro detail směn{"\n"}
            • Zelené dny mají zapsané směny{"\n"}
            • Modrý rámeček = dnešní den{"\n"}
            • Přepínejte mezi zobrazeními
          </Text>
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
    padding: 20,
  },
  header: {
    marginBottom: 25,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  dateHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  navArrow: {
    fontSize: 24,
    color: '#4A90E2',
    fontWeight: 'bold',
    paddingHorizontal: 15,
  },
  todayButton: {
    flex: 1,
    alignItems: 'center',
  },
  todayButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  toggleContainer: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 25,
    padding: 4,
    alignSelf: 'center',
  },
  toggleButton: {
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
  },
  toggleButtonActive: {
    backgroundColor: '#4A90E2',
  },
  toggleButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  toggleButtonTextActive: {
    color: 'white',
  },
  statsContainer: {
    backgroundColor: '#F0F7FF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 25,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
  },
  weeklyView: {
    marginBottom: 25,
  },
  weekDays: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  dayColumn: {
    alignItems: 'center',
    flex: 1,
  },
  dayName: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
    fontWeight: '500',
  },
  dayDate: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F8F9FA',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
  },
  dayWithShift: {
    backgroundColor: '#E8F5E9',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  dayDateText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  dayDateTextWithShift: {
    color: '#2E7D32',
  },
  dayIndicator: {
    position: 'absolute',
    bottom: -8,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  dayIndicatorText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  dayEarnings: {
    fontSize: 10,
    color: '#2E7D32',
    marginTop: 4,
  },
  monthlyView: {
    marginBottom: 25,
  },
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    paddingHorizontal: 5,
  },
  monthDayHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  calendarGrid: {
    marginBottom: 25,
  },
  calendarWeek: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  calendarDay: {
    flex: 1,
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 2,
    borderRadius: 8,
    backgroundColor: '#F8F9FA',
  },
  calendarDayWithShift: {
    backgroundColor: '#E8F5E9',
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  calendarDayToday: {
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  calendarDayEmpty: {
    backgroundColor: 'transparent',
  },
  calendarDayText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  calendarDayTextWithShift: {
    color: '#2E7D32',
  },
  calendarDayTextToday: {
    color: '#2196F3',
  },
  calendarDayIndicator: {
    position: 'absolute',
    bottom: 4,
    backgroundColor: '#4CAF50',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 10,
  },
  calendarDayIndicatorText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 10,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  legendColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 6,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
  quickActions: {
    gap: 12,
    marginBottom: 20,
  },
  quickActionButton: {
    backgroundColor: '#34C759',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  quickActionText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  secondaryButtonText: {
    color: '#4A90E2',
  },
  helpBox: {
    backgroundColor: '#FFF3CD',
    padding: 16,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
    marginBottom: 30,
  },
  helpTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  helpText: {
    fontSize: 13,
    color: '#856404',
    lineHeight: 20,
  },
});