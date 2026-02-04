import React, { useState, useEffect } from 'react';
import TaskCard from './components/TaskCard';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';
import { Plus, Sparkles } from 'lucide-react';

function App() {
  // Manejo de Estado (React Hooks)
  const [tasks, setTasks] = useState([]); // Lista de tareas
  const [newTask, setNewTask] = useState(''); // Valor del input
  const [loading, setLoading] = useState(true); // Estado de carga inicial

  // useEffect se ejecuta al montar el componente (load inicial)
  useEffect(() => {
    fetchTasks();
  }, []);

  // Función asíncrona para cargar tareas desde el backend
  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
    } finally {
      setLoading(false);
    }
  };

  // Manejador para crear nueva tarea
  const handleCreate = async (e) => {
    e.preventDefault(); // Evita que se recargue la página
    if (!newTask.trim()) return;
    try {
      const task = await createTask(newTask);
      // Actualizamos estado agregando la nueva tarea al final
      setTasks([...tasks, task]);
      setNewTask(''); // Limpiamos el input
    } catch (error) {
      console.error('Failed to create task', error);
    }
  };

  // Manejador para completar/descompletar
  const handleToggle = async (id, completed) => {
    try {
      // Optimistic Update: Actualizamos la UI antes de que responda el servidor para que se sienta instantáneo
      setTasks(tasks.map(t => t.id === id ? { ...t, completed } : t));
      await updateTask(id, { completed });
    } catch (error) {
      // Si falla, recargamos la lista real para corregir
      fetchTasks();
    }
  };

  // Manejador para eliminar
  const handleDelete = async (id) => {
    try {
      // Optimistic Delete
      setTasks(tasks.filter(t => t.id !== id));
      await deleteTask(id);
    } catch (error) {
      fetchTasks();
    }
  };

  return (
    // Contenedor principal con fondo oscuro
    <div className="min-h-screen bg-gray-950 flex justify-center py-12 px-4 selection:bg-purple-500/30">
      <div className="w-full max-w-xl">
        {/* Cabecera con efecto Neon Blur */}
        <div className="mb-10 text-center relative">
          <div className="absolute inset-0 bg-purple-500/20 blur-[100px] rounded-full pointer-events-none" />
          <h1 className="relative text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 drop-shadow-sm flex items-center justify-center gap-3">
            <Sparkles className="w-8 h-8 text-purple-400" />
            Neon Tasks
          </h1>
          <p className="relative text-gray-500 mt-2 font-light">Focus on what matters.</p>
        </div>

        {/* Input con gradiente animado */}
        <form onSubmit={handleCreate} className="mb-8 relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl opacity-50 group-hover:opacity-100 blur transition duration-500"></div>
          <div className="relative flex items-center bg-gray-900 rounded-xl overflow-hidden shadow-xl">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Add a new task..."
              className="w-full px-6 py-4 bg-transparent text-gray-100 placeholder-gray-500 focus:outline-none text-lg"
            />
            <button
              type="submit"
              className="p-4 bg-gray-800 text-purple-400 hover:text-white hover:bg-purple-600 transition-all duration-300"
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>
        </form>

        {/* Lista de Tareas */}
        <div className="space-y-2 relative z-10">
          {loading ? (
            <div className="text-center text-gray-600 py-10">Loading tasks...</div>
          ) : tasks.length === 0 ? (
            <div className="text-center text-gray-700 py-10 border border-dashed border-gray-800 rounded-xl">
              No tasks yet. Start by adding one!
            </div>
          ) : (
            tasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
