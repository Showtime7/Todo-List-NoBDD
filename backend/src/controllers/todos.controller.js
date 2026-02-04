const TodoModel = require('../models/todo.model');

// Controlador: Maneja la lógica de las peticiones HTTP y conecta con el Modelo

// Obtener todos los todos
exports.getAllTodos = (req, res) => {
    const todos = TodoModel.getAll();
    res.json(todos); // Responde con el array de todos en formato JSON
};

// Crear un nuevo todo
exports.createTodo = (req, res) => {
    // Validación: El título es obligatorio
    if (!req.body.title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const newTodo = TodoModel.create(req.body);
    res.status(201).json(newTodo); // 201 Created: Responde con el objeto creado
};

// Actualizar un todo existente
exports.updateTodo = (req, res) => {
    // req.params.id contiene el ID enviado en la URL
    const updatedTodo = TodoModel.update(req.params.id, req.body);
    if (!updatedTodo) {
        return res.status(404).json({ error: 'Todo not found' }); // 404 Not Found si no existe
    }
    res.json(updatedTodo);
};

// Eliminar un todo
exports.deleteTodo = (req, res) => {
    const success = TodoModel.delete(req.params.id);
    if (!success) {
        return res.status(404).json({ error: 'Todo not found' });
    }
    res.status(204).send(); // 204 No Content: Éxito pero sin cuerpo de respuesta
};
