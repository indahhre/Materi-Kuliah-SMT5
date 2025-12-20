import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { auth } from '../firebaseConfig';
import { onAuthStateChanged } from 'firebase/auth';
import { View, ActivityIndicator } from 'react-native';

export default function RootLayout() {
  const segments = useSegments();
  const router = useRouter();
  const [isInitializing, setIsInitializing] = useState(true);
  const [user, setUser] = useState<any>(null);

  // Perbaikan 1: Menambahkan 'isInitializing' ke dependency array agar sinkron
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      if (isInitializing) setIsInitializing(false);
    });
    return unsubscribe;
  }, [isInitializing]); 

  // Perbaikan 2: Logika proteksi rute (Auth Guard)
  useEffect(() => {
    if (isInitializing) return;

    const inAuthGroup = segments[0] === '(tabs)';
    const isSettingsPage = segments[0] === 'settings';

    if (!user && (inAuthGroup || isSettingsPage)) {
      // Jika tidak ada user dan mencoba akses fitur dalam, lempar ke landing/index
      router.replace('/');
    } else if (user && !inAuthGroup && !isSettingsPage) {
      // Jika ada user dan masih di luar (login/register), lempar ke dashboard
      router.replace('/(tabs)');
    }
  }, [user, segments, isInitializing, router]);

  if (isInitializing) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#22c55e" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="(tabs)" />
      
      {/* Registrasi halaman settings agar bisa diakses via router.push */}
      <Stack.Screen 
        name="settings" 
        options={{ 
          presentation: 'modal', 
          animation: 'slide_from_right' 
        }} 
      />
    </Stack>
  );
}