const admin = require("../firebaseAdmin");

/**
 * Registra un nuevo usuario y almacena sus datos adicionales en Firestore
 */
const registerUser = async (req, res) => {
  const { nombre, correo, contraseña, edad, especialidad, esAdmin } = req.body;

  try {
    // Crear usuario en Firebase Authentication
    const userRecord = await admin.auth().createUser({
      email: correo,
      password: contraseña,
      displayName: nombre,
    });

    // Guardar datos adicionales en Firestore
    await admin.firestore().collection("usuarios").doc(userRecord.uid).set({
      nombre,
      correo,
      edad,
      especialidad,
      esAdmin: esAdmin || false,
      creadoEn: new Date(),
    });

    res.status(201).json({
      message: "Usuario registrado correctamente",
      uid: userRecord.uid,
    });
  } catch (error) {
    res.status(500).json({ message: "Error al registrar usuario", error: error.message });
  }
};

/**
 * Verifica el token y obtiene los datos del usuario
 */
const loginUser = async (req, res) => {
  const { idToken } = req.body;

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    const uid = decodedToken.uid;

    // Obtener info del usuario desde Firestore
    const userDoc = await admin.firestore().collection("usuarios").doc(uid).get();

    if (!userDoc.exists) {
      return res.status(404).json({ message: "❌ Usuario no encontrado en Firestore" });
    }

    res.status(200).json({
      message: "Usuario autenticado correctamente",
      user: userDoc.data(),
    });
  } catch (error) {
    res.status(401).json({ message: "❌ Token inválido", error: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
};
