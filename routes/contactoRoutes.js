const express = require('express');
const router = express.Router();
const contactoController = require('../controllers/contactoController');
const { validarContacto } = require('../middlewares/validacion');

/**
 * Ruta para enviar un mensaje de contacto
 * POST /api/contacto
 * Aplica middleware de validación antes del controlador
 */
router.post('/', validarContacto, contactoController.enviarMensaje);

/**
 * Ruta para obtener un mensaje por ID
 * GET /api/contacto/:id
 */
router.get('/:id', contactoController.obtenerMensaje);

/**
 * Ruta para obtener todos los mensajes (solo para pruebas)
 * GET /api/contacto/todos
 */
router.get('/todos', contactoController.obtenerTodos);

module.exports = router;