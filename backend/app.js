const express = require("express");
const app = express();

app.use(express.json());

// Importar rutas
const loginRoutes = require("./routes/loginRoutes");    // Login, register, etc.
const logoutRoutes = require("./routes/logoutRoutes");  // Logout

// Montar rutas con el mismo prefijo /api/auth
app.use("/api/login", loginRoutes);
app.use("/api/logout", logoutRoutes);

module.exports = app;
