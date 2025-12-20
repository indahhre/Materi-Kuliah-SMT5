// app/skills.tsx
import React from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';

const SKILLS = [
  { name: 'HTML & CSS', v: 95 },
  { name: 'JavaScript', v: 90 },
  { name: 'React / React Native', v: 88 },
  { name: 'Figma / UI-UX', v: 92 },
  { name: 'Python (dasar)', v: 70 },
];

export default function Skills() {
  return (
    <ScrollView style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>Keterampilan</Text>
        <Text style={styles.subtitle}>Teknis & desain — dikemas profesional</Text>
      </View>

      <View style={styles.container}>
        {SKILLS.map((s, idx) => (
          <View key={idx} style={styles.row}>
            <Text style={styles.skillName}>{s.name}</Text>
            <View style={styles.barBg}>
              <View style={[styles.barFill, { width: `${s.v}%` }]} />
            </View>
            <Text style={styles.pct}>{s.v}%</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { backgroundColor: '#0F1112', flex: 1 },
  header: { padding: 22 },
  title: { color: '#FFD369', fontSize: 22, fontWeight: '900' },
  subtitle: { color: '#AAB2B9', marginTop: 6 },

  container: { padding: 22 },
  row: { marginBottom: 14, flexDirection: 'row', alignItems: 'center' },
  skillName: { color: '#EDEDED', width: 180, fontWeight: '700' },
  barBg: { backgroundColor: '#101214', height: 16, flex: 1, borderRadius: 10, overflow: 'hidden', marginHorizontal: 12 },
  barFill: { backgroundColor: '#4ECCA3', height: '100%' },
  pct: { color: '#AAB2B9', width: 44, textAlign: 'right' },
});
