import React, { useState, useEffect } from 'react';
import {
  StyleSheet, View, Text, SafeAreaView, TouchableOpacity,
  Platform, StatusBar
} from 'react-native';
import * as NavigationBar from 'expo-navigation-bar';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS, SPACING, RADIUS } from './src/theme';

import HomeScreen from './src/screens/HomeScreen';
import TrailsScreen from './src/screens/TrailsScreen';
import TrailDetailScreen from './src/screens/TrailDetailScreen';
import ParksScreen from './src/screens/ParksScreen';
import ParkDetailScreen from './src/screens/ParkDetailScreen';
import EventsScreen from './src/screens/EventsScreen';
import LoginScreen from './src/screens/LoginScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import AdminScreen from './src/screens/AdminScreen';

type Screen =
  | { name: 'Home' }
  | { name: 'Trilhas' }
  | { name: 'TrailDetail'; params: { trailId: string } }
  | { name: 'Parques' }
  | { name: 'ParkDetail'; params: { parkId: string } }
  | { name: 'Eventos' }
  | { name: 'Perfil' }
  | { name: 'Admin' };

type TabId = 'Home' | 'Trilhas' | 'Parques' | 'Eventos' | 'Perfil' | 'Admin';

const getTabs = (user: LoggedInUser | null) => {
  const baseTabs: { id: TabId; icon: keyof typeof Ionicons.glyphMap; label: string }[] = [
    { id: 'Home', icon: 'home', label: 'Início' },
    { id: 'Trilhas', icon: 'map', label: 'Trilhas' },
    { id: 'Parques', icon: 'leaf', label: 'Parques' },
    { id: 'Eventos', icon: 'calendar', label: 'Eventos' },
    { id: 'Perfil', icon: 'person', label: 'Perfil' },
  ];
  if (user?.role === 'ADMIN') {
    baseTabs.push({ id: 'Admin', icon: 'settings', label: 'Admin' });
  }
  return baseTabs;
};

export type LoggedInUser = {
  id: number;
  name: string;
  email: string;
  role?: string;
};

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'Home' });
  const [activeTab, setActiveTab] = useState<TabId>('Home');
  const [user, setUser] = useState<LoggedInUser | null>(null);

  useEffect(() => {
    if (Platform.OS === 'android') {
      NavigationBar.setVisibilityAsync('hidden');
      NavigationBar.setBehaviorAsync('overlay-swipe');
    }
  }, []);

  const navigate = (screenName: string, params?: any) => {
    switch (screenName) {
      case 'Home':
        setScreen({ name: 'Home' });
        setActiveTab('Home');
        break;
      case 'Trilhas':
        setScreen({ name: 'Trilhas' });
        setActiveTab('Trilhas');
        break;
      case 'TrailDetail':
        setScreen({ name: 'TrailDetail', params: { trailId: params.trailId } });
        break;
      case 'Parques':
        setScreen({ name: 'Parques' });
        setActiveTab('Parques');
        break;
      case 'ParkDetail':
        setScreen({ name: 'ParkDetail', params: { parkId: params.parkId } });
        break;
      case 'Eventos':
        setScreen({ name: 'Eventos' });
        setActiveTab('Eventos');
        break;
      case 'Perfil':
        setScreen({ name: 'Perfil' });
        setActiveTab('Perfil');
        break;
      case 'Admin':
        setScreen({ name: 'Admin' });
        setActiveTab('Admin');
        break;
    }
  };

  const goBackToTab = () => {
    setScreen({ name: activeTab } as Screen);
  };

  const renderScreen = () => {
    switch (screen.name) {
      case 'Home':
        return <HomeScreen onNavigate={navigate} />;
      case 'Trilhas':
        return <TrailsScreen onNavigate={navigate} />;
      case 'TrailDetail':
        return (
          <TrailDetailScreen
            trailId={screen.params.trailId}
            onBack={goBackToTab}
            onNavigate={navigate}
          />
        );
      case 'Parques':
        return <ParksScreen onNavigate={navigate} />;
      case 'ParkDetail':
        return (
          <ParkDetailScreen
            parkId={screen.params.parkId}
            onBack={goBackToTab}
            onNavigate={navigate}
          />
        );
      case 'Eventos':
        return <EventsScreen onNavigate={navigate} />;
      case 'Perfil':
        return user ? (
          <ProfileScreen onNavigate={navigate} user={user} onLogout={() => setUser(null)} />
        ) : (
          <LoginScreen onNavigate={navigate} onLogin={(u) => setUser(u)} />
        );
      case 'Admin':
        return <AdminScreen onNavigate={navigate} user={user} />;
      default:
        return <HomeScreen onNavigate={navigate} />;
    }
  };

  const handleTabPress = (tabId: TabId) => {
    setActiveTab(tabId);
    setScreen({ name: tabId } as Screen);
  };

  return (
    <View style={styles.rootWrapper}>
      <SafeAreaView style={styles.container}>
        <StatusBar hidden={true} />

        {/* Cabeçalho */}
        {screen.name !== 'Admin' && (
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              {(screen.name === 'TrailDetail' || screen.name === 'ParkDetail') ? (
                <TouchableOpacity onPress={goBackToTab} style={styles.headerBackBtn}>
                  <Ionicons name="chevron-back" size={22} color={COLORS.text} />
                </TouchableOpacity>
              ) : (
                <Ionicons name="trail-sign" size={22} color={COLORS.primary} />
              )}
              <Text style={styles.headerTitle}>Guia de Trilhas</Text>
            </View>
          </View>
        )}

        {/* Conteúdo */}
        <View style={styles.content}>
          {renderScreen()}
        </View>

        {/* Navegação Inferior */}
        {screen.name !== 'Admin' && (
          <View style={styles.bottomNav}>
            {getTabs(user).map(tab => {
              const isActive = activeTab === tab.id;
              return (
                <TouchableOpacity
                  key={tab.id}
                  style={styles.navItem}
                  onPress={() => handleTabPress(tab.id)}
                  activeOpacity={0.7}
                >
                  <View style={[styles.navIconBox, isActive && styles.navIconBoxActive]}>
                    <Ionicons
                      name={isActive ? tab.icon : (`${tab.icon}-outline` as keyof typeof Ionicons.glyphMap)}
                      size={22}
                      color={isActive ? COLORS.primary : COLORS.textLight}
                    />
                  </View>
                  <Text style={[styles.navText, isActive && styles.navTextActive]}>
                    {tab.label}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  rootWrapper: {
    flex: 1,
    backgroundColor: Platform.OS === 'web' ? '#e2e8f0' : COLORS.white,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    maxWidth: Platform.OS === 'web' ? 480 : '100%',
    width: '100%',
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: Platform.OS === 'web' ? 0.1 : 0,
    shadowRadius: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: SPACING.sm },
  headerBackBtn: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: COLORS.borderLight,
    justifyContent: 'center', alignItems: 'center',
  },
  headerTitle: { fontSize: 18, fontWeight: FONTS.semibold, color: COLORS.text },

  content: { flex: 1 },

  bottomNav: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 8,
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  navIconBox: {
    width: 40, height: 32, borderRadius: RADIUS.lg,
    alignItems: 'center', justifyContent: 'center', marginBottom: 2,
  },
  navIconBoxActive: { backgroundColor: COLORS.primaryBg },
  navText: { color: COLORS.textLight, fontSize: 10, fontWeight: FONTS.medium },
  navTextActive: { color: COLORS.primary, fontWeight: FONTS.semibold },
});
