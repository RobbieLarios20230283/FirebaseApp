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
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import LogoutButton from "../components/buttons/LogoutButton";
import { FirebaseContext } from "../context/FirebaseContext";
import { database } from "../config/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout } = useContext(FirebaseContext);

  const [profile, setProfile] = useState({ name: "", age: "", specialty: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isEditing, setIsEditing] = useState(false);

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
        console.log("User UID:", user?.uid);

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

  const handleEditOrSave = async () => {
    if (!isEditing) {
      setIsEditing(true);
      return;
    }

    // Validación opcional
    if (!profile.name || !profile.age || !profile.specialty) {
      Alert.alert("Campos incompletos", "Por favor completa todos los campos.");
      return;
    }

    try {
      const ref = doc(database, "students", user.uid);
      await setDoc(
        ref,
        {
          name: profile.name,
          age: profile.age,
          specialty: profile.specialty,
        },
        { merge: true }
      );

      Alert.alert("Éxito", "Perfil actualizado correctamente.");
      setIsEditing(false);
    } catch (e) {
      console.log("Error al guardar perfil:", e);
      Alert.alert("Error", "No se pudo guardar el perfil.");
    }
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
      {/* Botón Editar / Guardar */}
      <TouchableOpacity
        onPress={handleEditOrSave}
        style={[
          styles.editButton,
          { backgroundColor: isEditing ? "#28a745" : "#007bff" },
        ]}
      >
        <Text style={styles.editButtonText}>
          {isEditing ? "Guardar" : "Editar"}
        </Text>
      </TouchableOpacity>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Mi perfil</Text>

        {!!error && <Text style={styles.error}>{error}</Text>}

        {/* Nombre */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Nombre completo</Text>
          <TextInput
            style={styles.input}
            value={profile.name}
            editable={isEditing}
            onChangeText={(text) => setProfile({ ...profile, name: text })}
          />
        </View>

        {/* Correo (solo lectura) */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Correo electrónico</Text>
          <TextInput style={styles.input} value={user?.email ?? ""} editable={false} />
        </View>

        {/* Edad */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Edad</Text>
          <TextInput
            style={styles.input}
            value={String(profile.age)}
            editable={isEditing}
            keyboardType="numeric"
            onChangeText={(text) =>
              setProfile({ ...profile, age: parseInt(text) || "" })
            }
          />
        </View>

        {/* Especialidad */}
        <View style={styles.formGroup}>
          <Text style={styles.label}>Especialidad</Text>
          <TextInput
            style={styles.input}
            value={profile.specialty}
            editable={isEditing}
            onChangeText={(text) => setProfile({ ...profile, specialty: text })}
          />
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
  editButton: {
    alignSelf: "flex-end",
    marginTop: 10,
    marginRight: 20,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: 6,
  },
  editButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
});
