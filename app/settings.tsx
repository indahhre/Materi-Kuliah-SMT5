import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const router = useRouter();
  
  // State untuk Toggle interaktif
  const [isPushNotif, setPushNotif] = useState(true);
  const [isDarkMode, setDarkMode] = useState(false);
  const [isLocation, setLocation] = useState(true);

  const handleAction = (title: string) => {
    Alert.alert("Pengaturan", `Fungsi untuk ${title} akan segera hadir.`);
  };

  return (
    <View style={styles.container}>
      {/* CUSTOM HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pengaturan</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        
        {/* SECTION 1: PREFERENSI */}
        <Text style={styles.sectionLabel}>Preferensi Aplikasi</Text>
        <View style={styles.card}>
          <View style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#f0fdf4' }]}>
                <Ionicons name="notifications" size={20} color="#166534" />
              </View>
              <Text style={styles.itemText}>Notifikasi Push</Text>
            </View>
            <Switch 
              value={isPushNotif} 
              onValueChange={setPushNotif}
              trackColor={{ false: "#cbd5e1", true: "#22c55e" }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#f8fafc' }]}>
                <Ionicons name="moon" size={20} color="#64748b" />
              </View>
              <Text style={styles.itemText}>Mode Gelap (Beta)</Text>
            </View>
            <Switch 
              value={isDarkMode} 
              onValueChange={setDarkMode}
              trackColor={{ false: "#cbd5e1", true: "#22c55e" }}
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#eff6ff' }]}>
                <Ionicons name="location" size={20} color="#3b82f6" />
              </View>
              <Text style={styles.itemText}>Layanan Lokasi</Text>
            </View>
            <Switch 
              value={isLocation} 
              onValueChange={setLocation}
              trackColor={{ false: "#cbd5e1", true: "#22c55e" }}
            />
          </View>
        </View>

        {/* SECTION 2: AKUN */}
        <Text style={styles.sectionLabel}>Akun & Keamanan</Text>
        <View style={styles.card}>
          <SettingLink icon="person" title="Ubah Nama Hero" onPress={() => handleAction('Ubah Nama')} />
          <View style={styles.divider} />
          <SettingLink icon="mail" title="Update Email" onPress={() => handleAction('Update Email')} />
          <View style={styles.divider} />
          <SettingLink icon="lock-closed" title="Ganti Kata Sandi" onPress={() => handleAction('Ganti Sandi')} />
        </View>

        {/* SECTION 3: INFORMASI */}
        <Text style={styles.sectionLabel}>Tentang</Text>
        <View style={styles.card}>
          <SettingLink icon="document-text" title="Ketentuan Layanan" onPress={() => handleAction('Ketentuan')} />
          <View style={styles.divider} />
          <SettingLink icon="shield-checkmark" title="Kebijakan Privasi" onPress={() => handleAction('Privasi')} />
          <View style={styles.divider} />
          <View style={styles.settingItem}>
            <View style={styles.itemLeft}>
              <View style={[styles.iconBox, { backgroundColor: '#f1f5f9' }]}>
                <Ionicons name="information-circle" size={20} color="#94a3b8" />
              </View>
              <Text style={styles.itemText}>Versi Aplikasi</Text>
            </View>
            <Text style={styles.versionText}>v1.0.4-Gold</Text>
          </View>
        </View>

        {/* HAPUS AKUN (DANGER ZONE) */}
        <TouchableOpacity style={styles.dangerBtn} onPress={() => handleAction('Hapus Akun')}>
          <Text style={styles.dangerBtnText}>Hapus Akun Permanen</Text>
        </TouchableOpacity>

        <View style={{ height: 50 }} />
      </ScrollView>
    </View>
  );
}

// Sub-komponen untuk link yang bisa diklik
function SettingLink({ icon, title, onPress }: { icon: any, title: string, onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.itemLeft}>
        <View style={styles.iconBox}>
          <Ionicons name={icon} size={20} color="#475569" />
        </View>
        <Text style={styles.itemText}>{title}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between',
    paddingTop: 60, 
    paddingBottom: 20, 
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9'
  },
  backBtn: { padding: 8, backgroundColor: '#f8fafc', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
  scrollContent: { padding: 20 },
  sectionLabel: { fontSize: 13, fontWeight: 'bold', color: '#94a3b8', marginBottom: 10, marginTop: 10, textTransform: 'uppercase', letterSpacing: 1 },
  card: { backgroundColor: '#fff', borderRadius: 24, paddingHorizontal: 16, marginBottom: 20, elevation: 2, shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 10 },
  settingItem: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 16 },
  itemLeft: { flexDirection: 'row', alignItems: 'center' },
  iconBox: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#f8fafc', justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  itemText: { fontSize: 15, color: '#334155', fontWeight: '500' },
  divider: { height: 1, backgroundColor: '#f1f5f9', width: '100%' },
  versionText: { fontSize: 13, color: '#cbd5e1', fontWeight: 'bold' },
  dangerBtn: { marginTop: 10, padding: 18, borderRadius: 20, alignItems: 'center' },
  dangerBtnText: { color: '#ef4444', fontSize: 14, fontWeight: '600', textDecorationLine: 'underline' }
});