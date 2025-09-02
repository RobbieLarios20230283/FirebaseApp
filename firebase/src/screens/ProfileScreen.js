// src/screens/ProfileScreen.js
import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Platform,
  StatusBar,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import LogoutButton from "../components/buttons/LogoutButton";
import { FirebaseContext } from "../context/FirebaseContext";
import { database } from "../config/firebase";
import { doc, getDoc } from "firebase/firestore";

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout } = useContext(FirebaseContext);

  const [profile, setProfile] = useState({ name: "", age: "", specialty: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Cargar datos del estudiante desde Firestore
  useEffect(() => {
    const load = async () => {
      try {
        if (!user?.uid) {
          setError("No hay usuario autenticado.");
          return;
        }
        const ref = doc(database, "students", user.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data();
          setProfile({
            name: data.name ?? "",
            age: data.age ?? "",
            specialty: data.specialty ?? "",
          });
        } else {
          setError("Aún no hay datos guardados de este usuario.");
        }
      } catch (e) {
        console.log(e);
        setError("No se pudieron cargar los datos.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user?.uid]);

  const handleLogout = () => {
    Alert.alert(
      "Confirmar",
      "¿Seguro que deseas cerrar sesión?",
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: "Cerrar sesión",
          style: "destructive",
          onPress: async () => {
            try {
              await logout();
              navigation.reset({ index: 0, routes: [{ name: "Login" }] });
            } catch {
              Alert.alert("Error", "No se pudo cerrar sesión, intenta de nuevo.");
            }
          },
        },
      ],
      { cancelable: true }
    );
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <SafeAreaView
      style={[
        styles.container,
        Platform.OS === "android" && { paddingTop: StatusBar.currentHeight },
      ]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Mi perfil</Text>

        {!!error && <Text style={styles.error}>{error}</Text>}

        {/* Nombre */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Nombre completo</Text>
          <TextInput style={styles.input} value={profile.name} editable={false} />
        </View>

        {/* Correo (desde Auth) */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput style={styles.input} value={user?.email ?? ""} editable={false} />
        </View>

        {/* Edad */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Edad</Text>
          <TextInput
            style={styles.input}
            value={
              profile.age === 0 || profile.age === "0" || profile.age
                ? String(profile.age)
                : ""
            }
            editable={false}
          />
        </View>

        {/* Especialidad */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Especialidad</Text>
          <TextInput style={styles.input} value={profile.specialty} editable={false} />
        </View>
      </ScrollView>

      <LogoutButton onPress={handleLogout} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  content: { padding: 20, paddingBottom: 0 },
  title: { fontSize: 20, marginBottom: 16, fontWeight: "600" },
  formGroup: { marginBottom: 14 },
  label: { marginBottom: 6, color: "#333", fontWeight: "500" },
  input: {
    borderWidth: 1,
    borderColor: "#cfcfcf",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 44,
    fontSize: 15,
    color: "#000",
    backgroundColor: "#fafafa",
  },
  error: { color: "tomato", marginBottom: 10 },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
});
