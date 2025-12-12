import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';

export default function StatisticsScreen({ navigation }: any) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Statistiky
  const stats = {
    totalHours: 92,
    averageHourlyRate: 200,
    weeklyHours: 36,
    weeklyEarnings: 7200,
    monthlyEarnings: 18450,
    averageDaily: 1200,
    busiestDay: 'Středa',
    averageShiftLength: '8h 15min',
    highestDailyEarnings: '2 400 Kč',
  };

  // Data pro sloupcový graf
  const barChartData = [4000, 2000, 3000, 4500];

  // Týdenní data pro kalendářní přehled
  const weekDays = [
    { day: 'Po', hours: 8, earnings: 1600 },
    { day: 'Út', hours: 8, earnings: 1600 },
    { day: 'St', hours: 9, earnings: 1800 },
    { day: 'Čt', hours: 8, earnings: 1600 },
    { day: 'Pá', hours: 7, earnings: 1400 },
    { day: 'So', hours: 0, earnings: 0 },
    { day: 'Ne', hours: 0, earnings: 0 },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* HLAVIČKA */}
        <Text style={styles.header}>Statistiky</Text>

        {/* FILTRY ČASOVÉHO ROZSAHU */}
        <View style={styles.filters}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              timeRange === 'week' && styles.filterButtonActive
            ]}
            onPress={() => setTimeRange('week')}
          >
            <Text style={[
              styles.filterButtonText,
              timeRange === 'week' && styles.filterButtonTextActive
            ]}>
              Týden
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.filterButton,
              timeRange === 'month' && styles.filterButtonActive
            ]}
            onPress={() => setTimeRange('month')}
          >
            <Text style={[
              styles.filterButtonText,
              timeRange === 'month' && styles.filterButtonTextActive
            ]}>
              Měsíc
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[
              styles.filterButton,
              timeRange === 'year' && styles.filterButtonActive
            ]}
            onPress={() => setTimeRange('year')}
            >
            <Text style={[
              styles.filterButtonText,
              timeRange === 'year' && styles.filterButtonTextActive
            ]}>
              Rok
            </Text>
          </TouchableOpacity>
        </View>

        {/* KALENDÁŘNÍ PŘEHLED TÝDNE */}
        <View style={styles.weekOverview}>
          <Text style={styles.sectionTitle}>Týdenní přehled</Text>
          
          <View style={styles.weekGrid}>
            {weekDays.map((day, index) => (
              <View key={index} style={styles.dayContainer}>
                <Text style={styles.dayName}>{day.day}</Text>
                
                {/* Sloupec pro hodiny */}
                <View style={styles.barContainer}>
                  <View 
                    style={[
                      styles.hoursBar,
                      { height: day.hours * 10 } // 8h = 80px
                    ]}
                  >
                    {day.hours > 0 && (
                      <Text style={styles.barValue}>{day.hours}h</Text>
                    )}
                  </View>
                </View>
                
                {/* Výdělek */}
                <Text style={[
                  styles.dayEarnings,
                  day.earnings === 0 && styles.dayEarningsZero
                ]}>
                  {day.earnings > 0 ? `${day.earnings} Kč` : '-'}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* HLAVNÍ KPIs */}
        <View style={styles.mainStats}>
          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{stats.totalHours} h</Text>
              <Text style={styles.kpiLabel}>Celkem odpracováno</Text>
            </View>
            
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{stats.averageHourlyRate} Kč/h</Text>
              <Text style={styles.kpiLabel}>Průměrná sazba</Text>
            </View>
          </View>
          
          <View style={styles.kpiRow}>
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>{stats.weeklyHours} h</Text>
              <Text style={styles.kpiLabel}>Tento týden</Text>
            </View>
            
            <View style={styles.kpiCard}>
              <Text style={styles.kpiValue}>
                {stats.weeklyEarnings.toLocaleString('cs-CZ')} Kč
              </Text>
              <Text style={styles.kpiLabel}>Výdělek tento týden</Text>
            </View>
          </View>
        </View>

        {/* SLOPUCOVÝ GRAF VÝDĚLKU */}
        <View style={styles.chartSection}>
          <Text style={styles.sectionTitle}>Výdělek po týdnech</Text>
          
          <View style={styles.chartContainer}>
            <View style={styles.chart}>
              {barChartData.map((value, index) => (
                <View key={index} style={styles.barWrapper}>
                  <View style={styles.barBackground}>
                    <View 
                      style={[
                        styles.bar,
                        { height: `${(value / 5000) * 100}%` }
                      ]}
                    >
                      <Text style={styles.barText}>
                        {value.toLocaleString('cs-CZ')}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.barLabel}>T{index + 1}</Text>
                </View>
              ))}
            </View>
            
            {/* Legenda grafu */}
            <View style={styles.chartLegend}>
              <View style={styles.legendItem}>
                <View style={[styles.legendColor, { backgroundColor: '#4A90E2' }]} />
                <Text style={styles.legendText}>Výdělek (Kč)</Text>
              </View>
            </View>
          </View>
        </View>

        {/* DETALNÍ STATISTIKY */}
        <View style={styles.detailedStats}>
          <Text style={styles.sectionTitle}>Detailní analýza</Text>
          
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.busiestDay}</Text>
              <Text style={styles.statLabel}>Nejvytíženější den</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.averageShiftLength}</Text>
              <Text style={styles.statLabel}>Průměrná délka směny</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{stats.highestDailyEarnings}</Text>
              <Text style={styles.statLabel}>Nejvyšší výdělek/den</Text>
            </View>
            
            <View style={styles.statItem}>
              <Text style={styles.statValue}>
                {stats.monthlyEarnings.toLocaleString('cs-CZ')} Kč
              </Text>
              <Text style={styles.statLabel}>Celkem tento měsíc</Text>
            </View>
          </View>
        </View>

        {/* MOTIVAČNÍ ZPRÁVA */}
        <View style={styles.motivationCard}>
          <Text style={styles.motivationTitle}>🎯 Pokrok</Text>
          <Text style={styles.motivationText}>
            Tento měsíc pracuješ o 12 % více než minulý měsíc!
          </Text>
<TouchableOpacity 
  style={styles.goalsButton}
  onPress={() => navigation.navigate('Goals')}  // ← ZMĚNA ZDE
>
  <Text style={styles.goalsButtonText}>Nastavit cíle</Text>
</TouchableOpacity>
        </View>

        {/* EXPORT DAT */}
        <View style={styles.exportSection}>
          <Text style={styles.sectionTitle}>Export dat</Text>
          <Text style={styles.exportText}>
            Uložte si statistiky pro účetní nebo personalistu
          </Text>
          
          <View style={styles.exportButtons}>
            <TouchableOpacity style={styles.exportButton}>
              <Text style={styles.exportButtonText}>PDF</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.exportButton}>
              <Text style={styles.exportButtonText}>CSV</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.exportButton}>
              <Text style={styles.exportButtonText}>Excel</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* NÁPOVĚDA */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>📈 Jak číst statistiky</Text>
          <Text style={styles.infoText}>
            • Sloupce znázorňují hodiny práce{"\n"}
            • Výška sloupce = počet hodin{"\n"}
            • Filtrujte podle týdne/měsíce/roku{"\n"}
            • Exportujte data pro vedení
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
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 25,
    marginTop: 10,
  },
  filters: {
    flexDirection: 'row',
    backgroundColor: '#F8F9FA',
    borderRadius: 25,
    padding: 4,
    alignSelf: 'center',
    marginBottom: 25,
  },
  filterButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  filterButtonActive: {
    backgroundColor: '#4A90E2',
  },
  filterButtonText: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  weekOverview: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 15,
  },
  weekGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayContainer: {
    alignItems: 'center',
    flex: 1,
  },
  dayName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    marginBottom: 10,
  },
  barContainer: {
    height: 100,
    justifyContent: 'flex-end',
    marginBottom: 10,
  },
  hoursBar: {
    width: 20,
    backgroundColor: '#4A90E2',
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    justifyContent: 'flex-start',
    alignItems: 'center',
    minHeight: 4,
  },
  barValue: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    marginTop: 4,
  },
  dayEarnings: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '500',
    textAlign: 'center',
  },
  dayEarningsZero: {
    color: '#999',
  },
  mainStats: {
    marginBottom: 20,
  },
  kpiRow: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 15,
  },
  kpiCard: {
    flex: 1,
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
  },
  kpiValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 8,
  },
  kpiLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  chartSection: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  chartContainer: {
    alignItems: 'center',
  },
  chart: {
    flexDirection: 'row',
    height: 200,
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    width: '100%',
    marginBottom: 20,
  },
  barWrapper: {
    alignItems: 'center',
    flex: 1,
  },
  barBackground: {
    height: 150,
    justifyContent: 'flex-end',
    width: 30,
  },
  bar: {
    width: 25,
    backgroundColor: '#4A90E2',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    justifyContent: 'flex-end',
    alignItems: 'center',
    minHeight: 20,
  },
  barText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
    transform: [{ rotate: '-90deg' }],
    position: 'absolute',
    top: 10,
    left: -20,
  },
  barLabel: {
    marginTop: 8,
    color: '#666',
    fontSize: 12,
  },
  chartLegend: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 10,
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
  detailedStats: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statItem: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 15,
    marginBottom: 10,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#F57C00',
    marginBottom: 5,
    textAlign: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  motivationCard: {
    backgroundColor: '#E3F2FD',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
  },
  motivationTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 10,
  },
  motivationText: {
    fontSize: 14,
    color: '#1976D2',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 20,
  },
  goalsButton: {
    backgroundColor: '#1976D2',
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
  },
  goalsButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  exportSection: {
    backgroundColor: '#F3E5F5',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  exportText: {
    fontSize: 14,
    color: '#7B1FA2',
    marginBottom: 15,
    textAlign: 'center',
  },
  exportButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 15,
  },
  exportButton: {
    backgroundColor: '#7B1FA2',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  exportButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
  },
  infoBox: {
    backgroundColor: '#F8F9FA',
    padding: 16,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#666',
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
});