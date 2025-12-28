require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('../config/database');

// Importar rutas
const inventarioRoutes = require('./routes/inventarioRoutes');
const authRoutes = require('./routes/authRoutes'); // ← AGREGAR ESTA LÍNEA

// Importar middlewares
const errorHandler = require('./middlewares/errorHandler');

// Inicializar app
const app = express();

// Conectar a la base de datos
connectDB();

// Middlewares
app.use(helmet());
app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/inventario', inventarioRoutes);
app.use('/api/auth', authRoutes); // ← AGREGAR ESTA LÍNEA

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'API de Inventario funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Ruta 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada'
  });
});

// Manejo de errores
app.use(errorHandler);

// Iniciar servidor
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  console.log(`📊 Entorno: ${process.env.NODE_ENV}`);
  console.log(`🌐 URL: http://localhost:${PORT}`);
  console.log(`🔐 Rutas de autenticación: /api/auth/login, /api/auth/registrar`);
});

module.exports = app;
