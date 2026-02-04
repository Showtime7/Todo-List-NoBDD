import React from 'react';
// Lucide React: Librería de iconos optimizada
import { CheckCircle, Circle, Trash2, Clock } from 'lucide-react';

// Componente TaskCard: Representa una tarea individual
// Props:
// - task: Objeto con los datos de la tarea
// - onToggle: Función para cambiar estado completado
// - onDelete: Función para eliminar tarea
const TaskCard = ({ task, onToggle, onDelete }) => {
    return (
        <div
            // Tailwind CSS:
            // group: Permite estilos en hijos basados en hover del padre
            // relative: Posicionamiento relativo para elementos absolutos internos
            // transition-all duration-300: Animaciones suaves
            className={`
        group relative p-4 mb-3 rounded-xl border transition-all duration-300 ease-in-out
        ${task.completed
                    ? 'bg-gray-900/40 border-green-500/20 shadow-[0_0_15px_-5px_rgba(34,197,94,0.1)]' // Estilos si está completada
                    : 'bg-gray-900/60 border-gray-800 hover:border-purple-500/50 hover:shadow-[0_0_20px_-5px_rgba(168,85,247,0.15)]' // Estilos normales (Neon Purple al hover)
                }
      `}
        >
            <div className="flex items-center justify-between gap-4">
                {/* Botón para marcar como completado */}
                <button
                    onClick={() => onToggle(task.id, !task.completed)}
                    className="flex-shrink-0 transition-transform active:scale-95 text-gray-400 hover:text-green-400"
                >
                    {task.completed ? (
                        <CheckCircle className="w-6 h-6 text-green-500 drop-shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                    ) : (
                        <Circle className="w-6 h-6" />
                    )}
                </button>

                {/* Contenido de texto de la tarea */}
                <div className="flex-grow min-w-0">
                    <p className={`
            text-lg font-medium truncate transition-all duration-300
            ${task.completed ? 'text-gray-500 line-through' : 'text-gray-100 group-hover:text-white'}
          `}>
                        {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" />
                        <span>{new Date(task.createdAt || Date.now()).toLocaleDateString()}</span>
                    </div>
                </div>

                {/* Botón Eliminar (aparece solo al hacer hover en la tarjeta 'group-hover:opacity-100') */}
                <button
                    onClick={() => onDelete(task.id)}
                    className="
            flex-shrink-0 p-2 rounded-lg text-gray-500 
            opacity-0 group-hover:opacity-100 transition-all duration-200
            hover:text-red-400 hover:bg-red-500/10 hover:shadow-[0_0_10px_-3px_rgba(248,113,113,0.3)]
          "
                >
                    <Trash2 className="w-5 h-5" />
                </button>
            </div>

            {/* Línea de Neon decorativa en la parte inferior */}
            <div className={`
        absolute bottom-0 left-4 right-4 h-[1px] bg-gradient-to-r from-transparent via-current to-transparent opacity-0 transition-opacity duration-500
        ${task.completed ? 'text-green-500/50' : 'text-purple-500/50 group-hover:opacity-100'}
      `} />
        </div>
    );
};

export default TaskCard;
