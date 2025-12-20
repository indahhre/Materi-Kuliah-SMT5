// app/index.tsx
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();

  return (
    <ScrollView style={styles.page}>
      <LinearGradient colors={['#111217', '#14171A']} style={styles.hero}>
        <View style={styles.heroInner}>
          <View style={styles.left}>
            <Text style={styles.hi}>Halo, Saya</Text>
            <Text style={styles.name}>Indah Rizkika</Text>
            <Text style={styles.role}>UI/UX Designer & Front-end Developer</Text>
            <Text style={styles.lead}>
              Saya membuat produk digital dengan fokus pada desain yang bersih, konversi yang tinggi,
              dan pengalaman pengguna yang mulus. Lihat proyek saya untuk contoh implementasi nyata.
            </Text>

            <View style={styles.actions}>
              <TouchableOpacity style={styles.primary} onPress={() => router.push('/project')}>
                <Text style={styles.primaryText}>Lihat Proyek</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.secondary} onPress={() => router.push('/about')}>
                <Text style={styles.secondaryText}>Tentang Saya</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Image
            source={require('../../assets/images/profil_indah.jpg')}
            style={styles.profile}
          />
        </View>
      </LinearGradient>

      <View style={styles.quick}>
        <Text style={styles.quickTitle}>Highlight</Text>
        <View style={styles.quickRow}>
          <View style={styles.quickCard}>
            <Text style={styles.qNum}>1+</Text>
            <Text style={styles.qLabel}>Year Experience</Text>
          </View>
          <View style={styles.quickCard}>
            <Text style={styles.qNum}>5+</Text>
            <Text style={styles.qLabel}>Projects</Text>
          </View>
          <View style={styles.quickCard}>
            <Text style={styles.qNum}>3+</Text>
            <Text style={styles.qLabel}>Figma → Frontend</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#0F1112', flex: 1 },
  hero: { paddingVertical: 36, paddingHorizontal: 22 },
  heroInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  left: { flex: 1, maxWidth: 760 },
  hi: { color: '#AAB2B9', fontSize: 14, marginBottom: 8 },
  name: { color: '#EDEDED', fontSize: 36, fontWeight: '900' },
  role: { color: '#AAB2B9', fontSize: 16, marginTop: 8 },
  lead: { color: '#D7DBDD', marginTop: 14, lineHeight: 20 },
  actions: { flexDirection: 'row', marginTop: 18, gap: 12 },
  primary: { backgroundColor: '#4ECCA3', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  primaryText: { color: '#081013', fontWeight: '800' },
  secondary: { borderWidth: 1, borderColor: '#FFD369', paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
  secondaryText: { color: '#FFD369', fontWeight: '800' },
  profile: { width: 220, height: 220, borderRadius: 14, borderWidth: 3, borderColor: '#2A6F6D' },

  quick: { paddingHorizontal: 22, paddingVertical: 18 },
  quickTitle: { color: '#FFD369', fontWeight: '800', marginBottom: 12 },
  quickRow: { flexDirection: 'row', gap: 12 },
  quickCard: { backgroundColor: '#101213', padding: 16, borderRadius: 10, width: 140 },
  qNum: { color: '#EDEDED', fontSize: 20, fontWeight: '900' },
  qLabel: { color: '#9AA1A6', marginTop: 6 },
});
