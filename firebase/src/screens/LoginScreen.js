import React, { useState, useContext } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ToastAndroid,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import CustomButton from "../components/buttons/CustomButton.js";
import { AuthContext } from "../context/FirebaseContext.js";
import Logo from "../img/image.png";

export default function LoginScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, loading } = useContext(AuthContext);

  const handleLogin = async () => {
    if (!email || !password) {
      ToastAndroid.show("Por favor ingresa correo y contraseña", ToastAndroid.SHORT);
      return;
    }

    // (Opcional) exigir dominio institucional:
    // if (!email.endsWith("@ricaldone.edu.sv")) {
    //   ToastAndroid.show("Usa tu correo institucional", ToastAndroid.SHORT);
    //   return;
    // }

    try {
      const ok = await login(email.trim(), password);
      if (ok) {
        ToastAndroid.show("Inicio de sesión exitoso", ToastAndroid.SHORT);
      } else {
        // El contexto ya mapea/guarda el error; mostramos genérico aquí
        ToastAndroid.show("No se pudo iniciar sesión", ToastAndroid.LONG);
      }
    } catch (error) {
      // Firebase usa error.code / error.message, no error.response
      const msg = error?.message ?? "Error al iniciar sesión";
      ToastAndroid.show(msg, ToastAndroid.LONG);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo} resizeMode="contain" />

      <View style={styles.content}>
        <Text style={styles.title}>BIENVENIDO AL</Text>
        <Text style={styles.title}>SISTEMA DE ASISTENCIA ITR</Text>
        <Text style={styles.subtitle}>
          Ingresa tus credenciales para acceder al sistema
        </Text>

        {/* Email */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Correo electrónico institucional</Text>
          <TextInput
            style={styles.passwordInput}
            placeholder="usuario@ricaldone.edu.sv"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Password */}
        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Contraseña</Text>
          <View style={styles.passwordInputContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="********"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
              autoCorrect={false}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.showButton}
            >
              <Text style={styles.showButtonText}>
                {showPassword ? "Ocultar" : "Mostrar"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <CustomButton
          title={loading ? "Cargando..." : "INICIAR SESIÓN"}
          onPress={handleLogin}
          disabled={loading}
        />

        {/* Enlace a Register */}
        <Text style={[styles.subtitle, { marginTop: 14 }]}>
          ¿No tienes cuenta?{" "}
          <Text
            style={styles.footerHighlight}
            onPress={() => navigation.navigate("Register")}
          >
            Regístrate
          </Text>
        </Text>

        <Text style={styles.footer}>
          Desarrollado por los estudiantes de 3er año de la especialidad de{" "}
          <Text style={styles.footerHighlight}>Desarrollo de software</Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", alignItems: "center", paddingHorizontal: 20, paddingTop: 50 },
  logo: { width: 120, height: 120, marginBottom: 10 },
  content: { width: "100%", marginTop: 10 },
  title: { fontSize: 18, fontWeight: "bold", textAlign: "center" },
  subtitle: { fontSize: 14, color: "#999", textAlign: "center", marginVertical: 10 },
  inputWrapper: { width: "100%", marginVertical: 10 },
  label: { fontWeight: "bold", marginBottom: 5 },
  passwordInputContainer: { position: "relative", justifyContent: "center" },
  passwordInput: {
    height: 45, borderColor: "#ccc", borderWidth: 1, borderRadius: 5,
    paddingLeft: 10, paddingRight: 60, fontSize: 16,
  },
  showButton: { position: "absolute", right: 10, height: "100%", justifyContent: "center" },
  showButtonText: { color: "#007BFF", fontWeight: "bold", fontSize: 14 },
  footer: { marginTop: 20, textAlign: "center", fontSize: 12, color: "#555" },
  footerHighlight: { color: "#007BFF", fontWeight: "bold" },
});
