// screens/RegisterScreen.js
import React, { useState, useContext } from "react";
import { 
  View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, ToastAndroid 
} from "react-native";
import { FirebaseContext } from "../context/FirebaseContext";
import { database } from "../config/firebase";
import { doc, setDoc } from "firebase/firestore";

export default function RegisterScreen({ navigation }) {
  const { register, loading } = useContext(FirebaseContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [specialty, setSpecialty] = useState("");

  const handleRegister = async () => {
    if (!name || !email || !password || !age || !specialty) {
      ToastAndroid.show("Completa todos los campos", ToastAndroid.SHORT);
      return;
    }

    try {
      const createdUser = await register(email.trim(), password); // ✅ obtenemos el usuario

      if (createdUser) {
        const uid = createdUser.uid;

        await setDoc(doc(database, "students", uid), {
          name,
          email,
          age: parseInt(age),
          specialty,
          createdAt: new Date(),
        });

        ToastAndroid.show("Usuario registrado con éxito 🎉", ToastAndroid.LONG);
        navigation.replace("Login");
      } else {
        ToastAndroid.show("Error al registrar", ToastAndroid.LONG);
      }
    } catch (error) {
      console.log(error);
      ToastAndroid.show("Error al guardar en Firestore", ToastAndroid.LONG);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de Estudiante</Text>
      <Text style={styles.subtitle}>Crea tu cuenta para acceder al sistema</Text>

      <View style={styles.inputWrapper}>
        <Text style={styles.label}>Nombre completo</Text>
        <TextInput
          style={styles.input}
          placeholder="Juan Pérez"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputWrapper}>
        <Text style={styles.label}>Correo electrónico</Text>
        <TextInput
          style={styles.input}
          placeholder="usuario@correo.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputWrapper}>
        <Text style={styles.label}>Contraseña</Text>
        <TextInput
          style={styles.input}
          placeholder="********"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />
      </View>

      <View style={styles.inputWrapper}>
        <Text style={styles.label}>Edad</Text>
        <TextInput
          style={styles.input}
          placeholder="18"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />
      </View>

      <View style={styles.inputWrapper}>
        <Text style={styles.label}>Especialidad</Text>
        <TextInput
          style={styles.input}
          placeholder="Desarrollo de Software"
          value={specialty}
          onChangeText={setSpecialty}
        />
      </View>

      <TouchableOpacity 
        style={[styles.button, loading && { backgroundColor: "#999" }]} 
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Registrando..." : "Registrar"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        ¿Ya tienes cuenta?{" "}
        <Text style={styles.link} onPress={() => navigation.navigate("Login")}>
          Inicia sesión
        </Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: "#007BFF",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#555",
  },
  inputWrapper: {
    marginBottom: 15,
  },
  label: {
    fontWeight: "bold",
    marginBottom: 5,
    color: "#333",
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  button: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    fontWeight: "bold",
  },
  footer: {
    marginTop: 15,
    textAlign: "center",
    fontSize: 13,
    color: "#555",
  },
  link: {
    color: "#007BFF",
    fontWeight: "bold",
  },
});
