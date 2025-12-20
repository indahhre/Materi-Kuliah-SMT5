// components/ProjectModal.tsx
import React from 'react';
import { Modal, View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Linking } from 'react-native';

export default function ProjectModal({ visible, project, onClose }: any) {
  if (!project) return null;
  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.backdrop}>
        <View style={styles.card}>
          <ScrollView>
            <Image source={{ uri: project.image }} style={styles.image} />
            <View style={styles.body}>
              <Text style={styles.title}>{project.title}</Text>
              <Text style={styles.short}>{project.short}</Text>
              <Text style={styles.long}>{project.long}</Text>

              <View style={styles.actions}>
                <TouchableOpacity style={styles.btnPrimary} onPress={() => Linking.openURL(project.link)}>
                  <Text style={styles.btnTextPrimary}>Open Project</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.btnOutline} onPress={onClose}>
                  <Text style={styles.btnTextOutline}>Close</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(4,4,4,0.75)',
    justifyContent: 'center',
    padding: 18,
  },
  card: {
    backgroundColor: '#0E1011',
    borderRadius: 12,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  image: { width: '100%', height: 220 },
  body: { padding: 14 },
  title: { color: '#FFD369', fontSize: 20, fontWeight: '800' },
  short: { color: '#E6E9EA', marginTop: 10, fontWeight: '700' },
  long: { color: '#CFCFCF', marginTop: 8, lineHeight: 20 },
  actions: { flexDirection: 'row', marginTop: 16, gap: 10 },
  btnPrimary: { backgroundColor: '#4ECCA3', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 8 },
  btnTextPrimary: { color: '#081013', fontWeight: '800' },
  btnOutline: {
    marginLeft: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFD369',
  },
  btnTextOutline: { color: '#FFD369', fontWeight: '800' },
});
