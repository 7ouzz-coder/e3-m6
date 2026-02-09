// Importar express y hbs para vistas dinamcias
const express = require('express');
const hbs = require('hbs');

// Crear instancia de express
const app = express();

// Puerto del servidor
const PORT = 3000;

// Configuración de archivos estáticos
app.use(express.static('public'));

// Configuración del motor de vistas
app.set('view engine', 'hbs');

// Registro de parciales
hbs.registerPartials(__dirname + '/views/partials');

// Helper para la clase de prioridad
hbs.registerHelper('priorityClass', function(priority) {
  if (priority === 'alta') {
    return 'priority-high';
  } else if (priority === 'media') {
    return 'priority-medium';
  } else {
    return 'priority-low';
  }
});

// <====== Rutas ======>

// PARTE 2: Ruta para la vista de perfil (Vista dinámica simple)
app.get('/perfil', (req, res) => {
  res.render('perfil', {
    nombre: 'Ana',
    profesion: 'Desarrolladora Web'
  });
});

// PARTE 3: Ruta para el dashboard (Vista avanzada)
app.get('/dashboard', (req, res) => {
  const data = {
    user: {
      name: 'Carlos',
      isAdmin: true
    },
    projects: [
      {
        name: 'API Gateway',
        isCompleted: false,
        tasks: [
          { description: 'Diseñar endpoints', priority: 'alta' },
          { description: 'Implementar JWT', priority: 'alta' },
          { description: 'Crear documentación', priority: 'media' }
        ]
      },
      {
        name: 'Refactor del Frontend',
        isCompleted: true,
        tasks: [
          { description: 'Migrar a React 18', priority: 'baja' },
          { description: 'Actualizar dependencias', priority: 'baja' }
        ]
      },
      {
        name: 'Base de Datos',
        isCompleted: false,
        tasks: [] // Proyecto sin tareas para probar el 'else'
      }
    ]
  };
  res.render('dashboard', data);
});

// iniciar server
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
  console.log(`Página estática: http://localhost:${PORT}/`);
  console.log(`Perfil: http://localhost:${PORT}/perfil`);
  console.log(`Dashboard: http://localhost:${PORT}/dashboard`);
});