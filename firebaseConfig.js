import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import { GoogleGenerativeAI } from "@google/generative-ai";

const firebaseConfig = {
  apiKey: "AIzaSyDkHo1LIoBZoZOSrGCIFES3qZIs0flKWrM",
  authDomain: "trashmart-3cfa0.firebaseapp.com",
  projectId: "trashmart-3cfa0",
  storageBucket: "trashmart-3cfa0.firebasestorage.app",
  messagingSenderId: "683470788542",
  appId: "1:683470788542:web:10c17ccae28cd9c6d04bef",
  measurementId: "G-K7HFRDW3ZM"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage)
});

export const db = getFirestore(app);

// Inisialisasi Gemini AI secara aman dari .env
// Gunakan EXPO_PUBLIC_ agar terbaca oleh Expo
const geminiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY;

if (!geminiKey) {
  console.warn("Peringatan: EXPO_PUBLIC_GEMINI_API_KEY tidak ditemukan di file .env");
}

export const genAI = new GoogleGenerativeAI(geminiKey || "");