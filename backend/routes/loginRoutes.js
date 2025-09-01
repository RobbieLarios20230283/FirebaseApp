const express = require("express");
const router = express.Router();
const { loginUser } = require("../controllers/loginController"); // Ajusta el nombre y path según tu controlador

// Ruta POST /login para iniciar sesión (no requiere authMiddleware)
router.post("/login", loginUser);

module.exports = router;
