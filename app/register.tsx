import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, ScrollView } from 'react-native';
import { auth } from '../firebaseConfig';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword) {
      return Alert.alert("Error", "Semua kolom harus diisi!");
    }
    if (password !== confirmPassword) {
      return Alert.alert("Error", "Password tidak cocok!");
    }
    if (password.length < 6) {
      return Alert.alert("Error", "Password minimal 6 karakter!");
    }

    setLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert("Sukses", "Akun berhasil dibuat! Silakan login.");
      router.replace('/login');
    } catch (err: any) {
      Alert.alert("Gagal Daftar", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
        <Ionicons name="arrow-back" size={24} color="#166534" />
      </TouchableOpacity>

      <Text style={styles.title}>Buat Akun Baru</Text>
      <Text style={styles.subtitle}>Bergabunglah untuk mulai mengelola sampah secara cerdas.</Text>

      <View style={styles.inputGroup}>
        <View style={styles.inputWrapper}>
          <Ionicons name="mail-outline" size={20} color="#94a3b8" />
          <TextInput 
            style={styles.input} 
            placeholder="Email" 
            value={email} 
            onChangeText={setEmail} 
            autoCapitalize="none" 
            keyboardType="email-address"
          />
        </View>

        <View style={styles.inputWrapper}>
          <Ionicons name="lock-closed-outline" size={20} color="#94a3b8" />
          <TextInput 
            style={styles.input} 
            placeholder="Password" 
            value={password} 
            onChangeText={setPassword} 
            secureTextEntry 
          />
        </View>

        <View style={styles.inputWrapper}>
          <Ionicons name="shield-checkmark-outline" size={20} color="#94a3b8" />
          <TextInput 
            style={styles.input} 
            placeholder="Konfirmasi Password" 
            value={confirmPassword} 
            onChangeText={setConfirmPassword} 
            secureTextEntry 
          />
        </View>
      </View>

      <TouchableOpacity style={styles.mainButton} onPress={handleRegister} disabled={loading}>
        {loading ? <ActivityIndicator color="white" /> : <Text style={styles.mainButtonText}>DAFTAR SEKARANG</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push('/login')} style={styles.loginLink}>
        <Text style={styles.loginLinkText}>Sudah punya akun? <Text style={{fontWeight:'bold', color: '#166534'}}>Masuk di sini</Text></Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 25 },
  backBtn: { marginTop: 40, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { color: '#64748b', marginTop: 8, marginBottom: 30 },
  inputGroup: { gap: 15 },
  inputWrapper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#f8fafc', paddingHorizontal: 15, borderRadius: 15, borderWidth: 1, borderColor: '#e2e8f0' },
  input: { flex: 1, paddingVertical: 15, paddingHorizontal: 10, fontSize: 16 },
  mainButton: { backgroundColor: '#166534', padding: 18, borderRadius: 15, alignItems: 'center', marginTop: 30, elevation: 4 },
  mainButtonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  loginLink: { marginTop: 25, marginBottom: 50, alignItems: 'center' },
  loginLinkText: { color: '#64748b', fontSize: 14 }
});