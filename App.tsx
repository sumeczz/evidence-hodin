import React from 'react';
import { View, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { AppProvider } from './context/AppContext';

// Import obrazovek
import WelcomeScreen from './screens/WelcomeScreen';
import SetupScreen from './screens/SetupScreen';
import DashboardScreen from './screens/DashboardScreen';
import AddShiftScreen from './screens/AddShiftScreen';
import CalendarScreen from './screens/CalendarScreen';
import StatisticsScreen from './screens/StatisticsScreen';
import GoalsScreen from './screens/GoalsScreen';
import SettingsScreen from './screens/SettingsScreen';
import DetailScreen from './screens/DetailScreen';
import TestStorageScreen from './screens/TestStorageScreen';
import DebugScreen from './screens/DebugScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Dummy screen pro Add Shift (bude navigovat do modalu)
function AddShiftPlaceholder() {
  return null;
}

// Stack navigator pro Dashboard (s Detail screen)
function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardMain" component={DashboardScreen} />
      <Stack.Screen name="Detail" component={DetailScreen} />
    </Stack.Navigator>
  );
}

// Stack navigator pro Calendar
function CalendarStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="CalendarMain" component={CalendarScreen} />
    </Stack.Navigator>
  );
}

// Stack navigator pro Statistics
function StatisticsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="StatisticsMain" component={StatisticsScreen} />
    </Stack.Navigator>
  );
}

// Stack navigator pro Settings (s Goals)
function SettingsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SettingsMain" component={SettingsScreen} />
      <Stack.Screen name="Goals" component={GoalsScreen} />
    </Stack.Navigator>
  );
}

// Hlavní Tab navigator
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#4A90E2',
        tabBarInactiveTintColor: '#999',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E0E0E0',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 70,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: 4,
          fontWeight: '500',
        },
      })}
    >
      {/* Dashboard */}
      <Tab.Screen
        name="DashboardTab"
        component={DashboardStack}
        options={{
          tabBarLabel: 'Přehled',
          tabBarIcon: ({ color, size }) => (
            <DashboardIcon color={color} size={size} />
          ),
        }}
      />

      {/* Calendar */}
      <Tab.Screen
        name="CalendarTab"
        component={CalendarStack}
        options={{
          tabBarLabel: 'Kalendář',
          tabBarIcon: ({ color, size }) => (
            <CalendarIcon color={color} size={size} />
          ),
        }}
      />

      {/* Add Shift - velké centrální tlačítko */}
      <Tab.Screen
        name="AddShiftTab"
        component={AddShiftPlaceholder}
        listeners={({ navigation }) => ({
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('AddShift');
          },
        })}
        options={{
          tabBarLabel: '➕',
          tabBarIcon: ({ color }) => (
            <AddShiftIcon color={color} />
          ),
        }}
      />

      {/* Statistics */}
      <Tab.Screen
        name="StatisticsTab"
        component={StatisticsStack}
        options={{
          tabBarLabel: 'Statistiky',
          tabBarIcon: ({ color, size }) => (
            <StatisticsIcon color={color} size={size} />
          ),
        }}
      />

      {/* Settings */}
      <Tab.Screen
        name="SettingsTab"
        component={SettingsStack}
        options={{
          tabBarLabel: 'Více',
          tabBarIcon: ({ color, size }) => (
            <SettingsIcon color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Ikonky (jednoduché Text komponenty - lze později nahradit React Native SVG nebo Ionicons)
function DashboardIcon({ color, size = 24 }: any) {
  return <Text style={{ fontSize: size, color }}>📊</Text>;
}

function CalendarIcon({ color, size = 24 }: any) {
  return <Text style={{ fontSize: size, color }}>📅</Text>;
}

function AddShiftIcon({ color }: any) {
  return (
    <View
      style={{
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#4A90E2',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 8,
      }}
    >
      <Text style={{ fontSize: 28, color: 'white' }}>➕</Text>
    </View>
  );
}

function StatisticsIcon({ color, size = 24 }: any) {
  return <Text style={{ fontSize: size, color }}>📈</Text>;
}

function SettingsIcon({ color, size = 24 }: any) {
  return <Text style={{ fontSize: size, color }}>⚙️</Text>;
}

// Hlavní App stack s Welcome a Setup
function AppNavigator() {
  return (
    <Stack.Navigator 
      initialRouteName="Welcome"
      screenOptions={{ headerShown: false }}
    >
      <Stack.Group screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Setup" component={SetupScreen} />
        {/* Tab navigator jako hlavní obrazovka */}
        <Stack.Screen name="MainApp" component={TabNavigator} />
      </Stack.Group>

      {/* Modal pro AddShift a ostatní */}
      <Stack.Group
        screenOptions={{
          headerShown: false,
          presentation: 'card',
        }}
      >
        <Stack.Screen name="AddShift" component={AddShiftScreen} />
        <Stack.Screen name="TestStorage" component={TestStorageScreen} />
        <Stack.Screen name="Debug" component={DebugScreen} />
      </Stack.Group>
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AppProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
    </AppProvider>
  );
}