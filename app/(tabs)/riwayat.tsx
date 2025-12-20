import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, SafeAreaView, ActivityIndicator } from 'react-native';
import { db, auth } from '../../firebaseConfig';
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function HistoryScreen() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalPoin, setTotalPoin] = useState(0); // State baru untuk total poin

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "riwayat_sampah"),
      where("userId", "==", auth.currentUser.uid),
      orderBy("waktu", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      let poinHitung = 0;
      const data = snapshot.docs.map(d => {
        const docData = d.data();
        poinHitung += docData.poin || 0; // Menghitung akumulasi poin
        return { 
          id: d.id, 
          ...docData 
        };
      });
      setLogs(data);
      setTotalPoin(poinHitung); // Update total poin secara realtime
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const getCategoryTheme = (result: string) => {
    const text = result.toLowerCase();
    if (text.includes('plastik')) return { color: '#0ea5e9', icon: 'bottle-wine-outline' };
    if (text.includes('kertas') || text.includes('organik')) return { color: '#22c55e', icon: 'leaf-outline' };
    if (text.includes('logam') || text.includes('elektronik')) return { color: '#f59e0b', icon: 'flash-outline' };
    return { color: '#64748b', icon: 'trash-can-outline' };
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER YANG DIPERBARUI DENGAN TOTAL POIN */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Riwayat Kontribusi</Text>
          <Text style={styles.headerSub}>Total scan: {logs.length} kali</Text>
        </View>
        <LinearGradient 
          colors={['#166534', '#22c55e']} 
          style={styles.totalPointBadge}
        >
          <Ionicons name="star" size={14} color="#FFD700" />
          <Text style={styles.totalPointText}>{totalPoin.toLocaleString()}</Text>
          <Text style={styles.totalPointLabel}>Poin</Text>
        </LinearGradient>
      </View>

      <FlatList 
        data={logs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listPadding}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Ionicons name="receipt-outline" size={60} color="#cbd5e1" />
            <Text style={styles.emptyText}>Belum ada riwayat scan.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const theme = getCategoryTheme(item.hasil || "");
          return (
            <View style={styles.card}>
              <View style={[styles.categoryIndicator, { backgroundColor: theme.color }]} />
              
              <View style={styles.iconBox}>
                <MaterialCommunityIcons name={theme.icon as any} size={28} color={theme.color} />
              </View>

              <View style={styles.infoBox}>
                <Text style={styles.itemTitle} numberOfLines={1}>
                  {item.hasil ? item.hasil.split('\n')[0] : "Sampah Terdeteksi"}
                </Text>
                <View style={styles.timeRow}>
                  <Ionicons name="time-outline" size={12} color="#94a3b8" />
                  <Text style={styles.itemTime}>
                    {item.waktu?.toDate().toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                  </Text>
                </View>
              </View>

              <View style={styles.pointBox}>
                <LinearGradient 
                  colors={['#f0fdf4', '#dcfce7']} 
                  style={styles.pointBadge}
                >
                  <Text style={styles.pointText}>+{item.poin || 0}</Text>
                  <Text style={styles.pointLabel}>Poin</Text>
                </LinearGradient>
              </View>
            </View>
          );
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    padding: 25, 
    backgroundColor: '#fff', 
    borderBottomWidth: 1, 
    borderBottomColor: '#f1f5f9' 
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1e293b' },
  headerSub: { fontSize: 13, color: '#64748b', marginTop: 4 },
  
  // Gaya baru untuk Badge Total Poin di Header
  totalPointBadge: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 15,
    alignItems: 'center',
    flexDirection: 'row',
    gap: 5
  },
  totalPointText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  totalPointLabel: { color: '#fff', fontSize: 10, opacity: 0.9 },

  listPadding: { padding: 20, paddingBottom: 100 },
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    borderRadius: 20, 
    padding: 15, 
    marginBottom: 15, 
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 }
  },
  categoryIndicator: { width: 4, height: 40, borderRadius: 2, marginRight: 15 },
  iconBox: { width: 50, height: 50, borderRadius: 15, backgroundColor: '#f8fafc', justifyContent: 'center', alignItems: 'center' },
  infoBox: { flex: 1, marginLeft: 15 },
  itemTitle: { fontSize: 16, fontWeight: 'bold', color: '#334155' },
  timeRow: { flexDirection: 'row', alignItems: 'center', marginTop: 4 },
  itemTime: { fontSize: 12, color: '#94a3b8', marginLeft: 4 },
  pointBox: { alignItems: 'flex-end' },
  pointBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12, alignItems: 'center' },
  pointText: { fontSize: 15, fontWeight: 'bold', color: '#166534' },
  pointLabel: { fontSize: 9, color: '#166534', fontWeight: 'bold', textTransform: 'uppercase' },
  emptyBox: { alignItems: 'center', marginTop: 100 },
  emptyText: { marginTop: 15, color: '#94a3b8', fontSize: 16 }
});