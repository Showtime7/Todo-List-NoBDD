# ToDo List - Proyecto "Neon Tasks"

Este es un proyecto **Full Stack** de una lista de tareas (To-Do List) con estética Minimalista/Neon.
Utiliza **React (Vite+Tailwind)** para el Frontend y **Node.js (Express)** para el Backend.

## Estructura del Proyecto

El proyecto está organizado como un Monorepo:

-   `frontend/`: Código cliente (React).
-   `backend/`: Código servidor (API REST).

## Instalación y Ejecución

### Prerrequisitos
-   Tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior recomendada).

### Paso 1: Instalar dependencias

Abre una terminal y ejecuta:

**Para el Backend:**
```bash
cd ToDoList-Dev/backend
npm install
```

**Para el Frontend:**
```bash
cd ToDoList-Dev/frontend
npm install
```

### Paso 2: Ejecutar la aplicación

Necesitas correr ambas partes (Frontend y Backend) simultáneamente. Recomiendo usar **dos terminales**.

**Terminal 1 (Backend - Puerto 5000):**
```bash
cd ToDoList-Dev/backend
npm start
```
*Si quieres modo desarrollo con reinicio automático:* `npm run dev`

**Terminal 2 (Frontend - Puerto 5173/5174):**
```bash
cd ToDoList-Dev/frontend
npm run dev
```

### Paso 3: Abrir en el navegador

Observa la terminal del Frontend para ver la URL local (usualmente `http://localhost:5173` o `5174`). Ábrela en tu navegador.

## Tecnologías Clave

-   **Frontend**: React 19, Vite, TailwindCSS v4, Axios, Lucide Icons.
-   **Backend**: Node.js, Express, CORS.
-   **Base de Datos**: In-Memory (Array volátil, los datos se borran al reiniciar el servidor backend).
