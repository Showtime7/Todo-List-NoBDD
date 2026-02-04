// Almacenamiento en memoria para los Todos (Simula una base de datos)
let todos = [];
let nextId = 1;

class TodoModel {
    // Obtiene todos los items
    static getAll() {
        return todos;
    }

    // Crea un nuevo item
    static create(data) {
        const newTodo = {
            id: nextId++, // Genera ID autoincremental
            title: data.title,
            completed: false,
            createdAt: new Date()
        };
        todos.push(newTodo); // Guarda en el array
        return newTodo;
    }

    // Actualiza un item existente por ID
    static update(id, data) {
        // Busca el índice del item
        const index = todos.findIndex(t => t.id === parseInt(id));
        if (index === -1) return null; // Si no existe, retorna null

        // Crea un nuevo objeto mezclando el anterior con los nuevos datos
        todos[index] = { ...todos[index], ...data };
        return todos[index];
    }

    // Elimina un item por ID
    static delete(id) {
        const index = todos.findIndex(t => t.id === parseInt(id));
        if (index === -1) return false;

        todos.splice(index, 1); // Elimina 1 elemento en la posición index
        return true;
    }
}

module.exports = TodoModel;
