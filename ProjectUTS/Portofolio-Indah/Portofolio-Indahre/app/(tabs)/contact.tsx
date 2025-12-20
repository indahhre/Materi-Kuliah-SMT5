// app/contact.tsx
import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet, TextInput, TouchableOpacity, Linking } from 'react-native';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');

  const submit = () => {
    // no backend — open mailto with prefilled content
    const subject = encodeURIComponent('Inquiry from portfolio');
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
    Linking.openURL(`mailto:indah@example.com?subject=${subject}&body=${body}`);
  };

  return (
    <ScrollView style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Kontak</Text>
        <Text style={styles.subtitle}>Kirim pesan atau cek profil saya</Text>
      </View>

      <View style={styles.form}>
        <TextInput placeholder="Nama" placeholderTextColor="#9AA1A6" style={styles.input} value={name} onChangeText={setName} />
        <TextInput placeholder="Email" placeholderTextColor="#9AA1A6" style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />
        <TextInput placeholder="Pesan" placeholderTextColor="#9AA1A6" style={[styles.input, { height: 140 }]} multiline value={msg} onChangeText={setMsg} />

        <TouchableOpacity style={styles.send} onPress={submit}>
          <Text style={styles.sendText}>Kirim Pesan</Text>
        </TouchableOpacity>

        <View style={styles.links}>
          <TouchableOpacity onPress={() => Linking.openURL('https://github.com/indahhre')}>
            <Text style={styles.link}>💻 GitHub</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => Linking.openURL('https://www.instagram.com/')}>
            <Text style={styles.link}>📷 Instagram</Text>
          </TouchableOpacity>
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

  form: { padding: 22 },
  input: { backgroundColor: '#0B0D0E', color: '#EDEDED', padding: 12, borderRadius: 8, marginBottom: 12, borderWidth: 1, borderColor: '#151617' },
  send: { backgroundColor: '#4ECCA3', padding: 14, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  sendText: { color: '#081013', fontWeight: '800' },
  links: { marginTop: 18, flexDirection: 'row', gap: 12 },
  link: { color: '#AAB2B9', marginRight: 12 },
});
