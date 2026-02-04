const express = require('express');
const cors = require('cors');
const app = express();

// Configuración de Middlewares
app.use(cors()); // Habilita CORS para permitir peticiones desde el frontend (puertos distintos)
app.use(express.json()); // Permite a la aplicación entender JSON en el cuerpo de las peticiones (req.body)

// Ruta base de prueba
app.get('/', (req, res) => {
    res.json({ message: 'API Running' });
});

// Importación y registro de rutas de Todos
const todosRoutes = require('./routes/todos.routes');
// Todas las rutas definidas en todosRoutes comenzarán con /api/todos
app.use('/api/todos', todosRoutes);

module.exports = app;
