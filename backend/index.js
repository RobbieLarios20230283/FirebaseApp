const app = require("./app");
const dotenv = require("dotenv");

// Cargar variables de entorno desde el .env
dotenv.config();

// Puerto desde el .env o por defecto 5000
const PORT = process.env.PORT || 5000;

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
