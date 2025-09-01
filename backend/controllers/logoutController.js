const admin = require("../firebaseAdmin");

const logoutUser = async (req, res) => {
  const uid = req.uid; // Viene del middleware de autenticación

  if (!uid) {
    return res.status(400).json({ message: "UID no proporcionado" });
  }

  try {
    await admin.auth().revokeRefreshTokens(uid);
    res.status(200).json({ message: "Usuario desconectado correctamente (tokens revocados)" });
  } catch (error) {
    res.status(500).json({ message: "Error al cerrar sesión", error: error.message });
  }
};

module.exports = { logoutUser };
