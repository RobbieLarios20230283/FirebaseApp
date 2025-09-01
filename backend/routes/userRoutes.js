const express = require("express");
const router = express.Router();
const admin = require("../firebaseAdmin");
const { createUserProfile } = require("../controllers/userController");

// Middleware para validar token Firebase
async function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split("Bearer ")[1];
  if (!token) return res.status(401).json({ mensaje: "Token no proporcionado" });

  try {
    const decoded = await admin.auth().verifyIdToken(token);
    req.uid = decoded.uid;
    next();
  } catch (error) {
    console.error(error);
    return res.status(401).json({ mensaje: "Token inválido" });
  }
}

// Ruta para crear o actualizar perfil
router.post("/perfil", authMiddleware, async (req, res) => {
  const { nombre, edad, especialidad } = req.body;

  if (!nombre || !edad || !especialidad) {
    return res.status(400).json({ mensaje: "Faltan datos requeridos" });
  }

  try {
    const perfil = await createUserProfile(req.uid, nombre, edad, especialidad);
    res.json({ mensaje: "Perfil guardado correctamente", perfil });
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error al guardar perfil" });
  }
});

module.exports = router;
