import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { 
  API_KEY, AUTH_DOMAIN, PROJECT_ID, STORAGE_BUCKET, 
  MESSAGING_SENDER_ID, APP_ID 
} from '@env';

// Logs para verificar que las variables de entorno se están cargando correctamente
console.log("API_KEY:", API_KEY);
console.log("AUTH_DOMAIN:", AUTH_DOMAIN);
console.log("PROJECT_ID:", PROJECT_ID);
console.log("STORAGE_BUCKET:", STORAGE_BUCKET);
console.log("MESSAGING_SENDER_ID:", MESSAGING_SENDER_ID);
console.log("APP_ID:", APP_ID);

// Configuración correcta (asegúrate que storageBucket termine en '.appspot.com', no '.firebasestorage.app')
const firebaseConfig = {
  apiKey: API_KEY || "AIzaSyCMEGbFC7rOCzDgliXRrM8rLtd-aHYb2Lk",
  authDomain: AUTH_DOMAIN || "fir-app-ac8c4.firebaseapp.com",
  projectId: PROJECT_ID || "fir-app-ac8c4",
  storageBucket: STORAGE_BUCKET || "fir-app-ac8c4.appspot.com",
  messagingSenderId: MESSAGING_SENDER_ID || "114445264566",
  appId: APP_ID || "1:114445264566:web:d25e5553797d3c6ef82817",
};

const app = initializeApp(firebaseConfig);

console.log("AsyncStorage cargado:", AsyncStorage !== undefined);

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

const database = getFirestore(app);
const storage = getStorage(app);

export { app, auth, database, storage };
