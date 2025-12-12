import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  TextInput,
  Switch,
} from 'react-native';

export default function GoalsScreen({ navigation }: any) {
  // Stavy pro cíle
  const [monthlyEarningsGoal, setMonthlyEarningsGoal] = useState('30000');
  const [monthlyHoursGoal, setMonthlyHoursGoal] = useState('160');
  const [notifications, setNotifications] = useState(true);
  
  // Aktuální stav
  const currentStats = {
    earnings: 18450,
    hours: 92,
    daysPassed: 15,
    totalDays: 30,
  };

  // Výpočet progressu
  const earningsProgress = (currentStats.earnings / parseInt(monthlyEarningsGoal)) * 100;
  const hoursProgress = (currentStats.hours / parseInt(monthlyHoursGoal)) * 100;
  const daysProgress = (currentStats.daysPassed / currentStats.totalDays) * 100;

  // Zbývající do cíle
  const remainingEarnings = Math.max(0, parseInt(monthlyEarningsGoal) - currentStats.earnings);
  const remainingHours = Math.max(0, parseInt(monthlyHoursGoal) - currentStats.hours);
  const remainingDays = currentStats.totalDays - currentStats.daysPassed;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container}>
        {/* HLAVIČKA */}
        <Text style={styles.header}>Cíle</Text>
        <Text style={styles.subtitle}>Nastavte si cíle a sledujte svůj pokrok</Text>

        {/* CÍL 1: MĚSÍČNÍ VÝDĚLEK */}
        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalTitle}>💰 Měsíční výdělek</Text>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Upravit</Text>
            </TouchableOpacity>
          </View>
          
          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBackground}>
              <View 
                style={[
                  styles.progressFill,
                  { width: `${Math.min(earningsProgress, 100)}%` }
                ]}
              />
            </View>
            <View style={styles.progressLabels}>
              <Text style={styles.progressCurrent}>
                {currentStats.earnings.toLocaleString('cs-CZ')} Kč
              </Text>
              <Text style={styles.progressGoal}>
                {monthlyEarningsGoal} Kč
              </Text>
            </View>
          </View>
          
          {/* Detail cíle */}
          <View style={styles.goalDetails}>
            <View style={styles.goalDetailItem}>
              <Text style={styles.goalDetailValue}>
                {earningsProgress.toFixed(1)}%
              </Text>
              <Text style={styles.goalDetailLabel}>Splněno</Text>
            </View>
            
            <View style={styles.goalDetailItem}>
              <Text style={styles.goalDetailValue}>
                {remainingEarnings.toLocaleString('cs-CZ')} Kč
              </Text>
              <Text style={styles.goalDetailLabel}>Zbývá</Text>
            </View>
            
            <View style={styles.goalDetailItem}>
              <Text style={styles.goalDetailValue}>
                {Math.ceil(remainingEarnings / remainingDays).toLocaleString('cs-CZ')} Kč/den
              </Text>
              <Text style={styles.goalDetailLabel}>Denní cíl</Text>
            </View>
          </View>
        </View>

        {/* CÍL 2: MĚSÍČNÍ HODINY */}
        <View style={styles.goalCard}>
          <View style={styles.goalHeader}>
            <Text style={styles.goalTitle}>⏱️ Měsíční hodiny</Text>
            <TouchableOpacity style={styles.editButton}>
              <Text style={styles.editButtonText}>Upravit</Text>
            </TouchableOpacity>
          </View>
          
          {/* Progress bar */}
          <View style={styles.progressContainer}>
            <View style={styles.progressBackground}>
              <View 
                style={[
                  styles.progressFillHours,
                  { width: `${Math.min(hoursProgress, 100)}%` }
                ]}
              />
            </View>r
            <View style={styles.progressLabels}>
              <Text style={styles.progressCurrent}>
                {currentStats.hours} h
              </Text>
              <Text style={styles.progressGoal}>
                {monthlyHoursGoal} h
              </Text>
            </View>
          </View>
          
          {/* Detail cíle */}
          <View style={styles.goalDetails}>
            <View style={styles.goalDetailItem}>
              <Text style={styles.goalDetailValue}>
                {hoursProgress.toFixed(1)}%
              </Text>
              <Text style={styles.goalDetailLabel}>Splněno</Text>
            </View>
            
            <View style={styles.goalDetailItem}>
              <Text style={styles.goalDetailValue}>
                {remainingHours} h
              </Text>
              <Text style={styles.goalDetailLabel}>Zbývá</Text>
            </View>
            
            <View style={styles.goalDetailItem}>
              <Text style={styles.goalDetailValue}>
                {(remainingHours / remainingDays).toFixed(1)} h/den
              </Text>
              <Text style={styles.goalDetailLabel}>Denní cíl</Text>
            </View>
          </View>
        </View>

        {/* CÍL 3: ČASOVÝ POKROK (dny v měsíci) */}
        <View style={styles.timeCard}>
          <Text style={styles.timeTitle}>📅 Časový pokrok</Text>
          <Text style={styles.timeSubtitle}>
            {currentStats.daysPassed} z {currentStats.totalDays} dní tohoto měsíce
          </Text>
          
          <View style={styles.daysProgress}>
            {Array.from({ length: currentStats.totalDays }).map((_, index) => (
              <View 
                key={index}
                style={[
                  styles.dayDot,
                  index < currentStats.daysPassed && styles.dayDotPassed,
                  index === currentStats.daysPassed - 1 && styles.dayDotCurrent
                ]}
              />
            ))}
          </View>
          
          <View style={styles.timeStats}>
            <View style={styles.timeStat}>
              <Text style={styles.timeStatValue}>{remainingDays}</Text>
              <Text style={styles.timeStatLabel}>dní zbývá</Text>
            </View>
            
            <View style={styles.timeStat}>
              <Text style={styles.timeStatValue}>{daysProgress.toFixed(0)}%</Text>
              <Text style={styles.timeStatLabel}>měsíce za námi</Text>
            </View>
          </View>
        </View>

        {/* NOTIFIKACE */}
        <View style={styles.notificationsCard}>
          <Text style={styles.notificationsTitle}>🔔 Upozornění</Text>
          
          <View style={styles.notificationSetting}>
            <View style={styles.notificationText}>
              <Text style={styles.notificationLabel}>Připomenutí cílů</Text>
              <Text style={styles.notificationDescription}>
                Upozornění na zbývající cíle
              </Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#ddd', true: '#34C759' }}
            />
          </View>
          
          <View style={styles.notificationExamples}>
            <Text style={styles.notificationExample}>
              • "Chybí ti 5 hodin do cíle"
            </Text>
            <Text style={styles.notificationExample}>
              • "Dnes můžeš vydělat ještě 2 000 Kč"
            </Text>
            <Text style={styles.notificationExample}>
              • "Cíl na měsíc splněn z 65 %"
            </Text>
          </View>
        </View>

        {/* PREDIKCE */}
        <View style={styles.predictionCard}>
          <Text style={styles.predictionTitle}>📈 Predikce</Text>
          
          <View style={styles.predictionItem}>
            <Text style={styles.predictionLabel}>Při současném tempu:</Text>
            <Text style={styles.predictionValue}>
              {Math.round(currentStats.earnings / currentStats.daysPassed * currentStats.totalDays).toLocaleString('cs-CZ')} Kč
            </Text>
            <Text style={styles.predictionSubtext}>celkem tento měsíc</Text>
          </View>
          
          <View style={styles.predictionItem}>
            <Text style={styles.predictionLabel}>K dosažení cíle potřebuješ:</Text>
            <Text style={styles.predictionValue}>
              {Math.ceil(remainingEarnings / remainingDays).toLocaleString('cs-CZ')} Kč
            </Text>
            <Text style={styles.predictionSubtext}>každý den</Text>
          </View>
        </View>

        {/* TLAČÍTKA PRO AKCI */}
        <View style={styles.actionButtons}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => {
              // TODO: Otevřít modal pro nastavení cílů
            }}
          >
            <Text style={styles.primaryButtonText}>Nastavit nové cíle</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('StatisticsTab')}
          >
            <Text style={styles.secondaryButtonText}>Zobrazit podrobné statistiky</Text>
          </TouchableOpacity>
        </View>

        {/* MOTIVAČNÍ ZPRÁVY */}
        <View style={styles.motivationBox}>
          <Text style={styles.motivationTitle}>💪 Drž se toho!</Text>
          <Text style={styles.motivationText}>
            {remainingHours > 0 
              ? `Chybí ti ${remainingHours} hodin do měsíčního cíle. Můžeš to zvládnout!`
              : 'Měsíční cíl v hodinách již máš splněný! Skvělá práce!'}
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
    marginBottom: 5,
    marginTop: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  goalCard: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  goalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  editButton: {
    backgroundColor: '#E9ECEF',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 15,
  },
  editButtonText: {
    color: '#4A90E2',
    fontSize: 14,
    fontWeight: '500',
  },
  progressContainer: {
    marginBottom: 15,
  },
  progressBackground: {
    height: 20,
    backgroundColor: '#E9ECEF',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#4CAF50',
    borderRadius: 10,
  },
  progressFillHours: {
    height: '100%',
    backgroundColor: '#2196F3',
    borderRadius: 10,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  progressCurrent: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  progressGoal: {
    fontSize: 14,
    color: '#666',
  },
  goalDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  goalDetailItem: {
    alignItems: 'center',
    flex: 1,
  },
  goalDetailValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 4,
  },
  goalDetailLabel: {
    fontSize: 12,
    color: '#666',
  },
  timeCard: {
    backgroundColor: '#FFF3E0',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  timeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F57C00',
    marginBottom: 5,
  },
  timeSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
  },
  daysProgress: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 20,
  },
  dayDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FFE0B2',
  },
  dayDotPassed: {
    backgroundColor: '#FF9800',
  },
  dayDotCurrent: {
    backgroundColor: '#F57C00',
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  timeStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  timeStat: {
    alignItems: 'center',
  },
  timeStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F57C00',
    marginBottom: 5,
  },
  timeStatLabel: {
    fontSize: 12,
    color: '#666',
  },
  notificationsCard: {
    backgroundColor: '#F3E5F5',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  notificationsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#7B1FA2',
    marginBottom: 15,
  },
  notificationSetting: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E1BEE7',
  },
  notificationText: {
    flex: 1,
  },
  notificationLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  notificationDescription: {
    fontSize: 14,
    color: '#666',
  },
  notificationExamples: {
    marginTop: 10,
  },
  notificationExample: {
    fontSize: 14,
    color: '#7B1FA2',
    marginBottom: 5,
  },
  predictionCard: {
    backgroundColor: '#E8F5E9',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  predictionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 15,
  },
  predictionItem: {
    marginBottom: 15,
  },
  predictionLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  predictionValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  predictionSubtext: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  actionButtons: {
    gap: 12,
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#4A90E2',
    borderRadius: 12,
    padding: 18,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#F8F9FA',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  secondaryButtonText: {
    color: '#4A90E2',
    fontSize: 16,
    fontWeight: '500',
  },
  motivationBox: {
    backgroundColor: '#FFF3CD',
    borderRadius: 10,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#FFC107',
  },
  motivationTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#856404',
    marginBottom: 8,
  },
  motivationText: {
    fontSize: 13,
    color: '#856404',
    lineHeight: 20,
  },
});