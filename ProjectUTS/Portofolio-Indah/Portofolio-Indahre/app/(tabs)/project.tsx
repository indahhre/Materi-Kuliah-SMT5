import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import ProjectModal from '../../components/ProjectModals';

// 1. IMPOR GAMBAR LOKAL
// Pastikan nama file ini sesuai dengan yang ada di folder assets/images Anda.
// Kita menggunakan jalur relatif yang benar (naik dua tingkat)
const ProjectImage = require('../../assets/images/dimitri_3.jpg');

const PROJECTS = [
  {
    id: 'dimitri-kopi',
    title: 'Dimitri Kopi — Online Coffee Ordering',
    short: 'Web & app pemesanan kopi, desain UI/UX dan implementasi front-end.',
    long: `Dimitri Kopi adalah project yang terdiri dari website pemesanan kopi dan aplikasi mobile.
Fitur:
- Katalog produk, kategori, detail produk
- Cart & checkout (simulasi)
- Profil user & riwayat pesanan
- Desain UI mobile-first dan prototyping di Figma
Teknologi: React, React Native (Expo), Figma`,
    // 2. GANTI DENGAN VARIABEL GAMBAR LOKAL
    image: ProjectImage,
    link: 'https://example.com/dimitri-kopi',
  },
  {
    id: 'project-2',
    title: 'Project 2 — UI/UX Showcase',
    short: 'Project fokus research & high-fidelity prototype.',
    long: 'Detail lengkap project 2: penelitian pengguna, persona, wireframe, high-fi prototype, pengujian.',
    // 2. GANTI DENGAN VARIABEL GAMBAR LOKAL
    image: ProjectImage,
    link: 'https://example.com/project-2',
  },
  {
    id: 'project-3',
    title: 'Project 3 — Dashboard Mock',
    short: 'Dashboard analitik untuk manajemen data internal.',
    long: 'Dashboard menampilkan KPI, grafik interaktif, dan laporan yang dapat diekspor.',
    // 2. GANTI DENGAN VARIABEL GAMBAR LOKAL
    image: ProjectImage,
    link: 'https://example.com/project-3',
  },
];

export default function Projects() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selected, setSelected] = useState<any>(null);

  const open = (p: any) => { setSelected(p); setModalVisible(true); };
  const close = () => { setModalVisible(false); setSelected(null); };

  return (
    <ScrollView style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Proyek</Text>
        <Text style={styles.subtitle}>Proyek pilihan dengan dokumentasi & hasil kerja</Text>
      </View>

      <View style={styles.grid}>
        {PROJECTS.map((p) => (
          <View key={p.id} style={styles.card}>
            {/* Hapus source={{ uri: ... }} dan ganti menjadi source={p.image} */}
            <Image source={p.image} style={styles.image} />
            <View style={styles.body}>
              <Text style={styles.cardTitle}>{p.title}</Text>
              <Text style={styles.cardShort}>{p.short}</Text>
              <View style={styles.actions}>
                <TouchableOpacity style={styles.btn} onPress={() => open(p)}>
                  <Text style={styles.btnText}>Lihat Detail</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.link} onPress={() => { /* external link */ }}>
                  <Text style={styles.linkText}>Buka</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>

      <ProjectModal visible={modalVisible} project={selected} onClose={close} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#0F1112', flex: 1 },
  header: { padding: 22 },
  title: { color: '#FFD369', fontSize: 22, fontWeight: '900' },
  subtitle: { color: '#AAB2B9', marginTop: 6 },

  grid: { padding: 22, flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { 
    // Menggunakan minWidth untuk memastikan tampilan seluler yang lebih baik
    minWidth: '45%', 
    maxWidth: '48%', 
    backgroundColor: '#0F1112', 
    marginRight: 0, // Dihapus karena ada 'gap'
    marginBottom: 20, 
    borderRadius: 10, 
    overflow: 'hidden', 
    borderWidth: 1, 
    borderColor: '#131415' 
  },
  image: { width: '100%', height: 160 },
  body: { padding: 12 },
  cardTitle: { color: '#FFD369', fontWeight: '800' },
  cardShort: { color: '#D6D9DA', marginTop: 6, marginBottom: 12 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  btn: { backgroundColor: '#4ECCA3', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 },
  btnText: { fontWeight: '800', color: '#081013' },
  link: { paddingHorizontal: 8 },
  linkText: { color: '#AAB2B9', textDecorationLine: 'underline' },
});
