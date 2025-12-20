import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet, Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: '#22c55e',
      tabBarInactiveTintColor: '#94a3b8',
      headerShown: true,
      headerStyle: { backgroundColor: '#f0fdf4' },
      headerTintColor: '#166534',
      tabBarShowLabel: true, // Tetap muncul label, tapi ditata rapi
    }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Home', 
          tabBarIcon: ({color}) => <Ionicons name="home" size={24} color={color}/> 
        }} 
      />
      
      <Tabs.Screen 
        name="riwayat" 
        options={{ 
          title: 'Riwayat', 
          tabBarIcon: ({color}) => <Ionicons name="list" size={24} color={color}/> 
        }} 
      />

      {/* ICON SCAN AI YANG MENONJOL */}
      <Tabs.Screen 
        name="scan" 
        options={{ 
          title: 'Scan AI',
          tabBarIcon: ({ focused }) => (
            <View style={styles.scanButtonContainer}>
              <View style={[styles.scanButton, focused && styles.scanButtonActive]}>
                <Ionicons name="camera" size={32} color="#fff" />
              </View>
            </View>
          ),
          // Mengatur posisi label Scan agar tidak tertimpa tombol
          tabBarLabelStyle: { marginTop: 15, fontWeight: 'bold' }
        }} 
      />

      <Tabs.Screen 
        name="profile" 
        options={{ 
          title: 'Profil', 
          tabBarIcon: ({color}) => <Ionicons name="person" size={24} color={color}/> 
        }} 
      />
      
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 75,
    paddingBottom: Platform.OS === 'ios' ? 25 : 10,
    backgroundColor: '#ffffff',
    borderTopWidth: 0,
    elevation: 20, // Shadow untuk Android
    shadowColor: '#000', // Shadow untuk iOS
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
  },
  scanButtonContainer: {
    top: -20, // Membuat ikon naik keluar dari garis navbar
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#22c55e',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: '#ffffff', // Lingkaran putih pembatas
    elevation: 10,
    shadowColor: '#22c55e',
    shadowOpacity: 0.5,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  scanButtonActive: {
    backgroundColor: '#166534',
    transform: [{ scale: 1.1 }], // Sedikit membesar saat aktif
  }
});