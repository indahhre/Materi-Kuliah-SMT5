import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Navbar() {
  return (
    <View style={styles.navbar}>
      {/* Logo */}
      <Text style={styles.logo}>
        Indahhre
        <Text style={styles.logoHighlight}>Portfolio</Text>
      </Text>

      {/* Navigation Links */}
      <View style={styles.links}>
        <Link href="/" style={styles.link}>Beranda</Link>
        <Link href="/about" style={styles.link}>Tentang</Link>
        <Link href="/skills" style={styles.link}>Keterampilan</Link>
        <Link href="/project" style={styles.link}>Proyek</Link>
        <Link href="/contact" style={styles.link}>Kontak</Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    backgroundColor: '#1E1E1E',
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  logoHighlight: {
    color: '#5AA9E6',
  },
  links: {
    flexDirection: 'row',
  },
  link: {
    color: '#CCCCCC',
    fontSize: 16,
    marginHorizontal: 10,
    textDecorationLine: 'none',
  },
});
