import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'; // PERBAIKAN: Tambahkan import router
import { auth, db } from '../firebaseConfig'; // PERBAIKAN: Tambahkan import db & auth
import { collection, query, where, orderBy, onSnapshot } from 'firebase/firestore'; // PERBAIKAN: Tambahkan import firestore

export default function ActivityScreen() {
  const router = useRouter();
  const [activities, setActivities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) {
      setLoading(false);
      return;
    }

    const q = query(
      collection(db, 'scans'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setActivities(data);
      setLoading(false);
    }, () => {
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Riwayat Scan</Text>
        <View style={{ width: 40 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 25 }}>
        {loading ? (
          <ActivityIndicator size="large" color="#166534" />
        ) : activities.length === 0 ? (
          <Text style={{textAlign: 'center', color: '#94a3b8', marginTop: 50}}>Belum ada riwayat aktivitas</Text>
        ) : (
          activities.map((item) => (
            <View key={item.id} style={styles.card}>
              <MaterialCommunityIcons name="recycle" size={24} color="#22c55e" />
              <View style={{ flex: 1, marginLeft: 15 }}>
                <Text style={{ fontWeight: 'bold' }}>{item.itemName || 'Sampah'}</Text>
                <Text style={{ color: '#94a3b8', fontSize: 12 }}>{item.category || 'Umum'}</Text>
              </View>
              <Text style={{ color: '#166534', fontWeight: 'bold' }}>+50</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 60, paddingHorizontal: 20, paddingBottom: 20, backgroundColor: '#fff' },
  backBtn: { padding: 8, backgroundColor: '#f1f5f9', borderRadius: 12 },
  headerTitle: { fontSize: 18, fontWeight: 'bold' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', padding: 15, borderRadius: 20, marginBottom: 12, elevation: 2 }
});