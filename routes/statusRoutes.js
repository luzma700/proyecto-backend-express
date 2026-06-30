const express = require('express');
const router = express.Router();
const statusController = require('../controllers/statusController');

/**
 * Ruta para verificar el estado del servidor
 * GET /api/status
 */
router.get('/', statusController.getStatus);

/**
 * Ruta para obtener detalles del servidor
 * GET /api/status/detalles
 */
router.get('/detalles', statusController.getDetalles);

module.exports = router;