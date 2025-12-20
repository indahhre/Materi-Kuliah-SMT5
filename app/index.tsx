import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient colors={['#f0fdf4', '#dcfce7']} style={styles.background}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="leaf" size={80} color="#22c55e" />
          </View>
          <Text style={styles.title}>TrashSmart AI</Text>
          <Text style={styles.subtitle}>
            Kelola sampah lebih cerdas dengan bantuan AI untuk bumi yang lebih hijau.
          </Text>
          <TouchableOpacity style={styles.button} onPress={() => router.push('/login')}>
            <Text style={styles.buttonText}>Mulai Sekarang</Text>
            <Ionicons name="arrow-forward" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  background: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center', padding: 30 },
  iconContainer: { backgroundColor: 'white', padding: 25, borderRadius: 40, elevation: 5, marginBottom: 30 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#166534', marginBottom: 15 },
  subtitle: { fontSize: 16, color: '#475569', textAlign: 'center', lineHeight: 24, marginBottom: 50 },
  button: { backgroundColor: '#166534', flexDirection: 'row', paddingHorizontal: 40, paddingVertical: 18, borderRadius: 30, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold', marginRight: 10 }
});