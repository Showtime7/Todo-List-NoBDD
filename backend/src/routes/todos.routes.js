const express = require('express');
const router = express.Router();
const todosController = require('../controllers/todos.controller');

// Definición de Rutas
// Mapea las URLs (Endpoints) a funciones del controlador

router.get('/', todosController.getAllTodos);      // GET /api/todos -> Obtener lista
router.post('/', todosController.createTodo);      // POST /api/todos -> Crear item
router.put('/:id', todosController.updateTodo);    // PUT /api/todos/:id -> Actualizar item
router.delete('/:id', todosController.deleteTodo); // DELETE /api/todos/:id -> Eliminar item

module.exports = router;
