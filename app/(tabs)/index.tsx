import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, Modal, StatusBar } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps';
import * as Location from 'expo-location';

// --- DATABASE KONTEN EDUKASI ---
const EDU_DATA: any = {
  'Terbaru': [
    { id: 1, title: 'Kompos Cair Super', cat: 'TUTORIAL', icon: 'leaf', color: '#f0fdf4', iconCol: '#22c55e', time: '8 min', desc: 'Ubah sisa dapur menjadi nutrisi cair bagi tanaman Anda secara organik.' },
    { id: 2, title: 'Bahaya E-Waste', cat: 'URGENT', icon: 'battery-alert', color: '#fff1f2', iconCol: '#e11d48', time: '12 min', desc: 'Sampah elektronik mengandung logam berat yang sangat berbahaya bagi tanah.' },
    { id: 3, title: 'Zero Waste Living', cat: 'LIFESTYLE', icon: 'cart', color: '#f0f9ff', iconCol: '#0ea5e9', time: '5 min', desc: 'Langkah cerdas mengurangi produksi sampah harian demi bumi yang lebih bersih.' },
  ],
  'Populer': [
    { id: 3, title: 'Zero Waste Living', cat: 'LIFESTYLE', icon: 'cart', color: '#f0f9ff', iconCol: '#0ea5e9', time: '5 min', desc: 'Gaya hidup minim sampah yang kini menjadi tren global.' },
    { id: 4, title: 'Bank Sampah Digital', cat: 'EKONOMI', icon: 'wallet', color: '#ecfdf5', iconCol: '#059669', time: '7 min', desc: 'Tukarkan sampahmu menjadi pundi-pundi rupiah melalui aplikasi.' }
  ],
  'Tutorial': [
    { id: 1, title: 'Kompos Cair Super', cat: 'TUTORIAL', icon: 'leaf', color: '#f0fdf4', iconCol: '#22c55e', time: '8 min', desc: 'Tutorial lengkap fermentasi sisa organik menjadi pupuk cair.' },
    { id: 5, title: 'Upcycle Botol', cat: 'TUTORIAL', icon: 'cut', color: '#f5f3ff', iconCol: '#7c3aed', time: '10 min', desc: 'Mengolah botol bekas menjadi wadah hidroponik sederhana.' }
  ],
  'B3': [
    { id: 2, title: 'Bahaya E-Waste', cat: 'URGENT', icon: 'battery-alert', color: '#fff1f2', iconCol: '#e11d48', time: '12 min', desc: 'Penanganan khusus untuk sampah baterai dan perangkat elektronik.' }
  ],
  'Plastik': [
    { id: 7, title: 'Pilah Plastik 101', cat: 'EDUKASI', icon: 'refresh', color: '#eff6ff', iconCol: '#2563eb', time: '6 min', desc: 'Cara membedakan jenis plastik yang laku dijual dan yang tidak.' }
  ]
};

export default function HomeScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeCategory, setActiveCategory] = useState('Terbaru');
  const [showMap, setShowMap] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<any>(null);
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenMap = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert("Izin Ditolak", "Akses lokasi diperlukan.");
        return;
      }
      let userLocation = await Location.getCurrentPositionAsync({});
      setLocation({
        latitude: userLocation.coords.latitude,
        longitude: userLocation.coords.longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
      });
      setShowMap(true);
    } catch (err) {
      console.log("Location error minimized", err);
      Alert.alert("Error", "Gagal mendapatkan lokasi.");
    }
  };

  const hours = currentTime.getHours();
  let greeting = hours < 11 ? "Pagi" : hours < 15 ? "Siang" : hours < 18 ? "Sore" : "Malam";
  let themeColor = hours < 18 ? ['#064e3b', '#059669'] : ['#0f172a', '#1e293b'];

  return (
    <View style={styles.mainContainer}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false} stickyHeaderIndices={[0]}>
        
        {/* HEADER */}
        <View style={styles.stickyHeader}>
          <LinearGradient colors={['#ffffff', 'rgba(255,255,255,0.9)']} style={styles.headerInner}>
            <View>
              <Text style={styles.dateLabel}>{currentTime.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })} • {currentTime.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}</Text>
              <Text style={styles.welcomeText}>Selamat {greeting}, <Text style={styles.boldName}>Eco Hero ✨</Text></Text>
            </View>
            <TouchableOpacity style={styles.iconBtn}><Ionicons name="notifications" size={22} color="#1e293b" /><View style={styles.notifDot}/></TouchableOpacity>
          </LinearGradient>
        </View>

        <View style={styles.contentPadding}>
          {/* BANNER MAP */}
          <TouchableOpacity activeOpacity={0.9} style={styles.featuredCard} onPress={handleOpenMap}>
            <LinearGradient colors={themeColor as any} start={{x:0, y:0}} end={{x:1, y:1}} style={styles.featuredGradient}>
              <View style={styles.featuredInfo}>
                <View style={styles.tagLive}><View style={styles.pulseDot}/><Text style={styles.tagText}>LIVE UPDATE</Text></View>
                <Text style={styles.featuredTitle}>Zonasi Pengolahan Sampah</Text>
                <Text style={styles.featuredSub}>Cek titik drop-off sampah terdekat di kotamu.</Text>
                <View style={styles.joinBtn}><Text style={{fontWeight: 'bold', color: themeColor[0]}}>Cek Lokasi</Text></View>
              </View>
              <MaterialCommunityIcons name="map-marker-radius" size={100} color="rgba(255,255,255,0.15)" style={styles.bgIcon} />
            </LinearGradient>
          </TouchableOpacity>

          {/* KATEGORI */}
          <Text style={styles.sectionTitle}>Edukasi Smart-Waste</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.catScroll}>
            {Object.keys(EDU_DATA).map((cat) => (
              <TouchableOpacity key={cat} onPress={() => setActiveCategory(cat)} style={[styles.catBtn, activeCategory === cat && styles.catBtnActive]}>
                <Text style={[styles.catText, activeCategory === cat && styles.catTextActive]}>{cat}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* LIST EDUKASI */}
          <View style={styles.eduGrid}>
            {EDU_DATA[activeCategory].map((item: any) => (
              <TouchableOpacity key={item.id} style={styles.eduTile} onPress={() => setSelectedArticle(item)}>
                <View style={[styles.imageBox, {backgroundColor: item.color}]}>
                   <Ionicons name={item.icon} size={35} color={item.iconCol} />
                </View>
                <View style={styles.tileInfo}>
                  <Text style={[styles.tileCategory, {color: item.iconCol}]}>{item.cat}</Text>
                  <Text style={styles.tileTitle}>{item.title}</Text>
                  <View style={styles.tileMeta}><Ionicons name="time-outline" size={14} color="#64748b" /><Text style={styles.metaText}>{item.time}</Text></View>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#cbd5e1" />
              </TouchableOpacity>
            ))}
          </View>
        </View>
        <View style={{height: 100}} />
      </ScrollView>

      {/* MODAL HALAMAN DETAIL (NEW PAGE) */}
      <Modal visible={!!selectedArticle} animationType="slide">
        {selectedArticle && (
          <View style={styles.modalContent}>
            <LinearGradient colors={[selectedArticle.color, '#ffffff']} style={styles.modalHeader}>
              <TouchableOpacity style={styles.backBtn} onPress={() => setSelectedArticle(null)}>
                <Ionicons name="close-circle" size={40} color={selectedArticle.iconCol} />
              </TouchableOpacity>
              <Ionicons name={selectedArticle.icon} size={100} color={selectedArticle.iconCol} />
            </LinearGradient>
            <View style={styles.modalBody}>
              <Text style={styles.modalTitle}>{selectedArticle.title}</Text>
              <Text style={styles.modalDesc}>{selectedArticle.desc}</Text>
              <View style={styles.instructionBox}>
                <Text style={styles.stepTitle}>Langkah-langkah:</Text>
                <Text style={styles.stepText}>1. Siapkan bahan.{"\n"}2. Ikuti instruksi keamanan.{"\n"}3. Buang sampah sesuai jenisnya.</Text>
              </View>
              <TouchableOpacity style={[styles.doneBtn, {backgroundColor: selectedArticle.iconCol}]} onPress={() => setSelectedArticle(null)}>
                <Text style={styles.doneBtnText}>Tutup Artikel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </Modal>

      {/* MODAL PETA */}
      <Modal visible={showMap} animationType="fade">
        <View style={{flex: 1}}>
          {location && <MapView provider={PROVIDER_GOOGLE} style={{flex: 1}} initialRegion={location} showsUserLocation><Marker coordinate={location}/></MapView>}
          <TouchableOpacity style={styles.closeMapBtn} onPress={() => setShowMap(false)}><Ionicons name="close" size={30}/></TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#ffffff' },
  stickyHeader: { width: '100%', zIndex: 1000 },
  headerInner: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15 },
  dateLabel: { fontSize: 11, color: '#94a3b8', fontWeight: 'bold' },
  welcomeText: { fontSize: 18, color: '#1e293b' },
  boldName: { fontWeight: 'bold', color: '#166534' },
  iconBtn: { padding: 10, backgroundColor: '#f1f5f9', borderRadius: 12 },
  notifDot: { position: 'absolute', top: 10, right: 10, width: 8, height: 8, backgroundColor: '#ef4444', borderRadius: 4, borderWidth: 1.5, borderColor: '#fff' },
  contentPadding: { paddingHorizontal: 20 },
  featuredCard: { borderRadius: 25, overflow: 'hidden', marginTop: 10, elevation: 5 },
  featuredGradient: { padding: 25, flexDirection: 'row' },
  featuredInfo: { flex: 1, zIndex: 2 },
  tagLive: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.2)', alignSelf: 'flex-start', padding: 5, borderRadius: 6 },
  pulseDot: { width: 6, height: 6, backgroundColor: '#4ade80', borderRadius: 3, marginRight: 6 },
  tagText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
  featuredTitle: { color: '#fff', fontSize: 20, fontWeight: 'bold', marginTop: 10 },
  featuredSub: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 5 },
  joinBtn: { backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 10, alignSelf: 'flex-start', marginTop: 15 },
  bgIcon: { position: 'absolute', right: -15, bottom: -15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b', marginTop: 25, marginBottom: 15 },
  catScroll: { marginBottom: 20 },
  catBtn: { paddingHorizontal: 18, paddingVertical: 10, borderRadius: 15, backgroundColor: '#f8fafc', marginRight: 10 },
  catBtnActive: { backgroundColor: '#166534' },
  catText: { color: '#64748b', fontWeight: 'bold' },
  catTextActive: { color: '#fff' },
  eduGrid: { gap: 12 },
  eduTile: { flexDirection: 'row', backgroundColor: '#fff', borderRadius: 20, padding: 12, alignItems: 'center', borderWidth: 1, borderColor: '#f1f5f9', elevation: 2 },
  imageBox: { width: 70, height: 70, borderRadius: 15, justifyContent: 'center', alignItems: 'center' },
  tileInfo: { flex: 1, paddingLeft: 12 },
  tileCategory: { fontSize: 10, fontWeight: 'bold' },
  tileTitle: { fontSize: 16, fontWeight: 'bold', color: '#1e293b' },
  tileMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  metaText: { fontSize: 12, color: '#64748b', marginLeft: 4 },
  modalContent: { flex: 1, backgroundColor: '#fff' },
  modalHeader: { height: 250, justifyContent: 'center', alignItems: 'center' },
  backBtn: { position: 'absolute', top: 50, left: 20 },
  modalBody: { flex: 1, padding: 25, marginTop: -30, backgroundColor: '#fff', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  modalTitle: { fontSize: 26, fontWeight: 'bold', color: '#1e293b' },
  modalDesc: { fontSize: 16, color: '#475569', marginTop: 15, lineHeight: 24 },
  instructionBox: { backgroundColor: '#f8fafc', padding: 20, borderRadius: 15, marginTop: 20 },
  stepTitle: { fontWeight: 'bold', marginBottom: 10 },
  stepText: { color: '#475569', lineHeight: 22 },
  doneBtn: { marginTop: 'auto', marginBottom: 30, padding: 18, borderRadius: 15, alignItems: 'center' },
  doneBtnText: { color: '#fff', fontWeight: 'bold' },
  closeMapBtn: { position: 'absolute', top: 50, right: 20, backgroundColor: '#fff', padding: 10, borderRadius: 30, elevation: 5 }
});