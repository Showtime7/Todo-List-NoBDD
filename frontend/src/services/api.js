import axios from 'axios';

// Instancia de Axios pre-configurada
// Axios es una librería para hacer peticiones HTTP al Backend
const api = axios.create({
    baseURL: 'http://localhost:5000/api', // URL base de nuestro servidor Backend
    headers: {
        'Content-Type': 'application/json',
    },
});

// Funciones helpers para cada operación
// Estas funciones devuelven Promesas que se resuelven con los datos
export const getTasks = () => api.get('/todos').then(res => res.data);
export const createTask = (title) => api.post('/todos', { title }).then(res => res.data);
export const updateTask = (id, data) => api.put(`/todos/${id}`, data).then(res => res.data);
export const deleteTask = (id) => api.delete(`/todos/${id}`);

export default api;
