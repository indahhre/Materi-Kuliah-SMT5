import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { auth, db } from '../../firebaseConfig';
import { signOut } from 'firebase/auth'; 
import { useRouter } from 'expo-router';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function ProfileScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('riwayat');
  const [scans, setScans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const userEmail = auth.currentUser?.email || 'Eco Hero';
  const userInitial = userEmail.substring(0, 1).toUpperCase();

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    // Pastikan Index di Firebase Console sudah aktif (klik Save di browser jika diminta)
    const q = query(
      collection(db, 'scans'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setScans(data);
      setLoading(false);
    }, (err) => {
      console.error("Firestore Error:", err.message);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    Alert.alert("Konfirmasi", "Apakah kamu yakin ingin keluar?", [
      { text: "Batal", style: "cancel" },
      { 
        text: "Keluar", 
        style: "destructive", 
        onPress: async () => { 
          try {
            await signOut(auth); 
            router.replace('/login'); 
          } catch (e) {
            console.error("Logout Error:", e);
          }
        } 
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerBar}>
        <Text style={styles.headerTitle}>Profil</Text>
        <TouchableOpacity style={styles.iconButton} onPress={() => router.push('/settings')}>
          <Ionicons name="settings-outline" size={22} color="#1e293b" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <LinearGradient colors={['#ffffff', '#f8fafc']} style={styles.heroSection}>
          <View style={styles.avatarWrapper}>
            <LinearGradient colors={['#22c55e', '#15803d']} style={styles.avatar}>
              <Text style={styles.avatarText}>{userInitial}</Text>
            </LinearGradient>
            <TouchableOpacity style={styles.cameraBadge}>
              <Ionicons name="camera" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
          <Text style={styles.userName}>Eco Hero ✨</Text>
          <Text style={styles.userEmail}>{userEmail}</Text>
        </LinearGradient>

        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <Text style={styles.statVal}>{scans.length}</Text>
            <Text style={styles.statLab}>Scan</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={[styles.statVal, {color: '#16a34a'}]}>{scans.length * 50}</Text>
            <Text style={styles.statLab}>Poin</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statVal}>Gold</Text>
            <Text style={styles.statLab}>Rank</Text>
          </View>
        </View>

        <View style={styles.tabContainer}>
          <TouchableOpacity 
            style={[styles.tabBtn, activeTab === 'riwayat' && styles.tabActive]} 
            onPress={() => setActiveTab('riwayat')}
          >
            <Text style={[styles.tabText, activeTab === 'riwayat' && styles.tabTextActive]}>Riwayat Scan</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tabBtn, activeTab === 'info' && styles.tabActive]} 
            onPress={() => setActiveTab('info')}
          >
            <Text style={[styles.tabText, activeTab === 'info' && styles.tabTextActive]}>Informasi</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.contentArea}>
          {activeTab === 'riwayat' ? (
            loading ? (
              <ActivityIndicator color="#22c55e" style={{ marginTop: 20 }} />
            ) : scans.length === 0 ? (
              <Text style={styles.emptyText}>Belum ada riwayat scan</Text>
            ) : (
              scans.map((item) => (
                <View key={item.id} style={styles.activityItem}>
                  <View style={styles.activityIcon}>
                    <MaterialCommunityIcons name="recycle" size={20} color="#16a34a" />
                  </View>
                  <View style={{flex: 1}}>
                    <Text style={styles.activityName}>{item.itemName || 'Sampah'}</Text>
                    <Text style={styles.activityDate}>{item.category || 'Kategori'}</Text>
                  </View>
                  <Text style={styles.activityPoints}>+{item.points || 50}</Text>
                </View>
              ))
            )
          ) : (
            <View style={styles.infoList}>
              <TouchableOpacity style={styles.infoRow}>
                <Ionicons name="shield-checkmark-outline" size={20} color="#64748b" />
                <Text style={styles.infoRowText}>Keamanan Akun</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.infoRow}>
                <Ionicons name="help-buoy-outline" size={20} color="#64748b" />
                <Text style={styles.infoRowText}>Pusat Bantuan</Text>
              </TouchableOpacity>
            </View>
          )}

          <TouchableOpacity style={styles.btnLogout} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={20} color="#ef4444" />
            <Text style={styles.btnLogoutText}>Keluar Akun</Text>
          </TouchableOpacity>
        </View>
        <View style={{height: 50}} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 50, paddingBottom: 15 },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#1e293b' },
  iconButton: { padding: 8, backgroundColor: '#f1f5f9', borderRadius: 12 },
  heroSection: { alignItems: 'center', paddingVertical: 20 },
  avatarWrapper: { position: 'relative', marginBottom: 15 },
  avatar: { width: 100, height: 100, borderRadius: 50, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 36, fontWeight: 'bold', color: '#fff' },
  cameraBadge: { position: 'absolute', bottom: 0, right: 0, backgroundColor: '#1e293b', padding: 8, borderRadius: 20, borderWidth: 3, borderColor: '#fff' },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#1e293b' },
  userEmail: { fontSize: 14, color: '#64748b', marginTop: 4 },
  statsCard: { flexDirection: 'row', backgroundColor: '#fff', marginHorizontal: 25, marginTop: 25, borderRadius: 20, padding: 20, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1 },
  statItem: { flex: 1, alignItems: 'center' },
  statVal: { fontSize: 18, fontWeight: '800', color: '#1e293b' },
  statLab: { fontSize: 12, color: '#94a3b8', marginTop: 4 },
  divider: { width: 1, height: '60%', backgroundColor: '#f1f5f9', alignSelf: 'center' },
  tabContainer: { flexDirection: 'row', marginTop: 30, paddingHorizontal: 25, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  tabBtn: { paddingBottom: 12, marginRight: 25 },
  tabActive: { borderBottomWidth: 3, borderBottomColor: '#22c55e' },
  tabText: { fontSize: 15, fontWeight: '600', color: '#94a3b8' },
  tabTextActive: { color: '#1e293b' },
  contentArea: { paddingHorizontal: 25, paddingTop: 20 },
  activityItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 16, backgroundColor: '#f8fafc', padding: 12, borderRadius: 16 },
  activityIcon: { width: 40, height: 40, backgroundColor: '#dcfce7', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  activityName: { fontSize: 15, fontWeight: '700', color: '#1e293b' },
  activityDate: { fontSize: 12, color: '#94a3b8', marginTop: 2 },
  activityPoints: { fontSize: 15, fontWeight: 'bold', color: '#16a34a' },
  emptyText: { textAlign: 'center', color: '#94a3b8', marginTop: 20 },
  infoList: { marginTop: 5 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#f8fafc' },
  infoRowText: { flex: 1, marginLeft: 15, fontSize: 15, color: '#334155' },
  btnLogout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', marginTop: 40, padding: 16, borderRadius: 16, backgroundColor: '#fff1f2' },
  btnLogoutText: { marginLeft: 10, color: '#ef4444', fontWeight: 'bold' }
});