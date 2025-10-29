// app/about.tsx
import React from 'react';
import { ScrollView, View, Text, StyleSheet, Image } from 'react-native';

export default function About() {
  return (
    <ScrollView style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Tentang Saya</Text>
        <Text style={styles.subtitle}>Cerita, pengalaman, dan keahlian saya</Text>
      </View>

      <View style={styles.content}>
        <Image source={require('../../assets/images/profil_indah.jpg')} style={styles.photo} />

        <View style={styles.right}>
          <Text style={styles.paragraph}>
            Saya, Indah Rizkika, adalah mahasiswa Teknik Informatika yang fokus pada antarmuka pengguna
            dan implementasi front-end. Sejak memulai, saya aktif mengerjakan project UI/UX dan
            aplikasi web/mobile. Saya menggabungkan riset pengguna, desain wireframe, prototyping
            di Figma, dan akhirnya mengimplementasikannya dengan React/React Native.
          </Text>

          <Text style={styles.paragraph}>
            Pengalaman utama: pembuatan UI untuk Dimitri Kopi (website & aplikasi pesanan kopi),
            pembuatan dashboard prototipe, dan beberapa studi kasus UX untuk e-commerce kecil.
            Saya kerja dengan metodologi iteratif: research → design → test → implement.
          </Text>

          <Text style={styles.subTitle}>Quick facts</Text>
          <View style={styles.facts}>
            <View style={styles.fact}><Text style={styles.factKey}>Education</Text><Text style={styles.factVal}>S1 Informatika</Text></View>
            <View style={styles.fact}><Text style={styles.factKey}>Location</Text><Text style={styles.factVal}>Indonesia</Text></View>
            <View style={styles.fact}><Text style={styles.factKey}>Tools</Text><Text style={styles.factVal}>Figma, React, Expo</Text></View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#0F1112', flex: 1 },
  header: { padding: 22 },
  title: { color: '#FFD369', fontSize: 22, fontWeight: '900' },
  subtitle: { color: '#AAB2B9', marginTop: 6 },

  content: { padding: 22, flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  photo: { width: 220, height: 220, borderRadius: 12, borderWidth: 3, borderColor: '#4ECCA3' },
  right: { flex: 1, maxWidth: 900, marginLeft: 18 },
  paragraph: { color: '#D7DBDD', marginBottom: 12, lineHeight: 20 },
  subTitle: { color: '#EDEDED', fontWeight: '800', marginTop: 8 },
  facts: { marginTop: 10 },
  fact: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#101214' },
  factKey: { color: '#AAB2B9' },
  factVal: { color: '#EDEDED', fontWeight: '700' },
});
