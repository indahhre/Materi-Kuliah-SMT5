import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Image } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { db, auth, genAI } from '../../firebaseConfig'; // Pastikan path ../../ benar
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

export default function ScanScreen() {
  const router = useRouter();
  const [image, setImage] = useState<string | null>(null);
  const [base64, setBase64] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
      setBase64(result.assets[0].base64 || null);
    }
  };

  const processScan = async () => {
    if (!base64) {
      Alert.alert("Peringatan", "Ambil foto sampah terlebih dahulu");
      return;
    }

    setLoading(true);
    try {
      // Menggunakan model terbaru untuk menghindari error 404
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });
      const prompt = "Sebutkan nama benda ini dan kategorinya (Organik/Anorganik) dalam format JSON murni: { \"itemName\": \"...\", \"category\": \"...\" }";
      
      const imageParts = [{ inlineData: { data: base64, mimeType: "image/jpeg" } }];
      const result = await model.generateContent([prompt, ...imageParts]);
      const response = await result.response;
      const text = response.text();
      
      const cleanJson = text.replace(/```json|```/gi, "").trim();
      const dataAI = JSON.parse(cleanJson);

      if (auth.currentUser) {
        await addDoc(collection(db, "scans"), {
          userId: auth.currentUser.uid,
          itemName: dataAI.itemName,
          category: dataAI.category,
          points: 50,
          createdAt: serverTimestamp(),
        });

        Alert.alert("Berhasil!", `Ini ${dataAI.itemName} (${dataAI.category}). +50 Poin!`, [
          { text: "OK", onPress: () => router.push('/(tabs)/profile') }
        ]);
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Gagal", "AI tidak merespons atau masalah jaringan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Analisis Sampah AI</Text>
      <TouchableOpacity style={styles.cameraBox} onPress={pickImage}>
        {image ? <Image source={{ uri: image }} style={styles.preview} /> : 
          <View style={{ alignItems: 'center' }}>
            <Ionicons name="camera" size={60} color="#cbd5e1" />
            <Text style={{ color: '#94a3b8', marginTop: 10 }}>Klik untuk Foto</Text>
          </View>
        }
      </TouchableOpacity>
      {loading ? <ActivityIndicator size="large" color="#22c55e" style={{ marginTop: 30 }} /> : 
        <TouchableOpacity style={[styles.btnScan, !image && { opacity: 0.5 }]} onPress={processScan} disabled={!image}>
          <MaterialCommunityIcons name="auto-fix" size={20} color="white" />
          <Text style={styles.btnText}>Mulai Scan</Text>
        </TouchableOpacity>
      }
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 25, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 40, color: '#1e293b' },
  cameraBox: { width: '100%', height: 350, backgroundColor: '#f8fafc', borderRadius: 25, borderStyle: 'dashed', borderWidth: 2, borderColor: '#e2e8f0', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' },
  preview: { width: '100%', height: '100%' },
  btnScan: { marginTop: 40, backgroundColor: '#22c55e', paddingVertical: 18, paddingHorizontal: 60, borderRadius: 20, flexDirection: 'row', alignItems: 'center' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 16, marginLeft: 10 }
});