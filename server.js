// Importación de dependencias
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

// Importación de middlewares personalizados
const { errorHandler } = require('./middlewares/errorHandler');
const { logger } = require('./middlewares/logger');

// Importación de rutas
const statusRoutes = require('./routes/statusRoutes');
const contactoRoutes = require('./routes/contactoRoutes');

// Configuración de la aplicación Express
const app = express();
const PORT = process.env.PORT || 3000;

// === MIDDLEWARES GLOBALES ===
// 1. Middleware para logging de solicitudes (morgan)
app.use(morgan(process.env.LOG_LEVEL || 'dev'));

// 2. Middleware para CORS
app.use(cors());

// 3. Middleware para parsear JSON
app.use(express.json());

// 4. Middleware para parsear datos URL-encoded
app.use(express.urlencoded({ extended: true }));

// 5. Middleware de logger personalizado
app.use(logger);

// === RUTAS ===
// Ruta de prueba / status
app.use('/api/status', statusRoutes);

// Ruta de contacto
app.use('/api/contacto', contactoRoutes);

// Ruta raíz (opcional)
app.get('/', (req, res) => {
    res.json({
        mensaje: 'Bienvenido a la API de mi proyecto',
        version: '1.0.0',
        endpoints: {
            '/api/status': 'GET - Verificar estado del servidor',
            '/api/contacto': 'POST - Enviar mensaje de contacto',
            '/api/contacto/:id': 'GET - Obtener mensaje por ID'
        }
    });
});

// === MANEJO DE ERRORES ===
// Middleware para rutas no encontradas (404)
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada',
        mensaje: `La ruta ${req.method} ${req.url} no existe`,
        statusCode: 404
    });
});

// Middleware global de manejo de errores
app.use(errorHandler);

// === INICIO DEL SERVIDOR ===
app.listen(PORT, () => {
    console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`📌 Modo: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📋 Endpoints disponibles:`);
    console.log(`   - GET  /api/status`);
    console.log(`   - POST /api/contacto`);
    console.log(`   - GET  /api/contacto/:id`);
    console.log(`   - GET  /`);
});

// Manejo de errores no capturados
process.on('unhandledRejection', (error) => {
    console.error('❌ Error no manejado (Rejection):', error);
    process.exit(1);
});

process.on('uncaughtException', (error) => {
    console.error('❌ Error no capturado (Exception):', error);
    process.exit(1);
});

module.exports = app;