require('dotenv').config(); // Carga las variables de entorno desde el archivo .env
const app = require('./app');
const PORT = process.env.PORT || 5000; // Define el puerto: usa el de .env o 5000 por defecto

// Inicia el servidor escuchando en el puerto definido
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
