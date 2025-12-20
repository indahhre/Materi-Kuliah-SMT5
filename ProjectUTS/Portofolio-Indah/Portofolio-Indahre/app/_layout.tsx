// app/_layout.tsx
import React from 'react';
import { Slot } from 'expo-router';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import Navbar from '../components/navbar';
import Footer from '../components/footer';

export default function RootLayout() {
  return (
    <SafeAreaView style={styles.shell}>
      <Navbar />
      <View style={styles.content}>
        <Slot />
      </View>
      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: '#0F1112' },
  content: { flex: 1 },
});
