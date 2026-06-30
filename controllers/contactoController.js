// Importar el servicio (lo crearemos luego)
const contactoService = require('../services/contactoService');

/**
 * Controlador para las rutas de contacto
 * Maneja las solicitudes de mensajes de contacto
 */
const contactoController = {
    /**
     * Envía un nuevo mensaje de contacto
     * POST /api/contacto
     */
    enviarMensaje: (req, res, next) => {
        try {
            const { nombre, email, mensaje } = req.body;
            
            // Llamar al servicio para procesar el mensaje
            const resultado = contactoService.guardarMensaje({
                nombre,
                email,
                mensaje
            });
            
            res.status(201).json({
                success: true,
                message: 'Mensaje enviado correctamente',
                data: resultado
            });
        } catch (error) {
            // Pasar el error al middleware de manejo de errores
            next(error);
        }
    },
    
    /**
     * Obtiene un mensaje por su ID
     * GET /api/contacto/:id
     */
    obtenerMensaje: (req, res, next) => {
        try {
            const { id } = req.params;
            
            // Validar que el ID sea válido
            if (!id || isNaN(id)) {
                const error = new Error('ID inválido');
                error.statusCode = 400;
                throw error;
            }
            
            // Buscar el mensaje
            const mensaje = contactoService.obtenerMensajePorId(parseInt(id));
            
            if (!mensaje) {
                const error = new Error(`Mensaje con ID ${id} no encontrado`);
                error.statusCode = 404;
                throw error;
            }
            
            res.status(200).json({
                success: true,
                data: mensaje
            });
        } catch (error) {
            next(error);
        }
    },
    
    /**
     * Obtiene todos los mensajes (opcional para pruebas)
     * GET /api/contacto/todos
     */
    obtenerTodos: (req, res, next) => {
        try {
            const mensajes = contactoService.obtenerTodos();
            res.status(200).json({
                success: true,
                count: mensajes.length,
                data: mensajes
            });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = contactoController;