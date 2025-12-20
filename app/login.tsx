import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { auth } from '../firebaseConfig';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleAction = async (type: 'login' | 'register') => {
    if (!email || !password) return Alert.alert("Error", "Isi email dan password");
    setLoading(true);
    try {
      if (type === 'login') {
        await signInWithEmailAndPassword(auth, email, password);
        router.replace('/(tabs)');
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        Alert.alert("Sukses", "Akun berhasil dibuat!");
      }
    } catch (err: any) {
      Alert.alert("Error", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={24} color="#166534" />
      </TouchableOpacity>

      <Text style={styles.title}>Masuk Akun</Text>
      <Text style={styles.subtitle}>Silakan login untuk melanjutkan kontribusimu.</Text>

      <View style={styles.inputGroup}>
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={20} color="#94a3b8" />
          <TextInput style={styles.input} placeholder="Email" value={email} onChangeText={setEmail} autoCapitalize="none" />
        </View>

        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={20} color="#94a3b8" />
          <TextInput style={styles.input} placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
        </View>
      </View>

      <TouchableOpacity style={styles.mainButton} onPress={() => handleAction('login')} disabled={loading}>
        {loading ? <ActivityIndicator color="white" /> : <Text style={styles.mainButtonText}>MASUK</Text>}
      </TouchableOpacity>

    
    <TouchableOpacity onPress={() => router.push('/register')} style={styles.regButton}>
      <Text style={styles.regText}>Belum punya akun? <Text style={{fontWeight:'bold', color: '#166534'}}>Daftar Sekarang</Text></Text>
    </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 25 },
  backBtn: { marginTop: 40, marginBottom: 30 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { color: '#64748b', marginTop: 8, marginBottom: 40 },
  inputGroup: { gap: 15 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f1f5f9', paddingHorizontal: 15, borderRadius: 15, borderWidth: 1, borderColor: '#e2e8f0' },
  input: { flex: 1, paddingVertical: 15, paddingHorizontal: 10, fontSize: 16 },
  mainButton: { backgroundColor: '#22c55e', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 30, elevation: 4 },
  mainButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  regButton: { marginTop: 25, alignItems: 'center' },
  regText: { color: '#64748b', fontSize: 14 }
});