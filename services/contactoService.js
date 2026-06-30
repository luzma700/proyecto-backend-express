/**
 * Servicio para manejar la lógica de negocio de los mensajes de contacto
 * Simula una base de datos en memoria para este ejercicio
 */

// Base de datos simulada en memoria
let mensajes = [];
let contadorId = 1;

const contactoService = {
    /**
     * Guarda un nuevo mensaje
     * @param {Object} datos - Datos del mensaje {nombre, email, mensaje}
     * @returns {Object} Mensaje guardado con ID
     */
    guardarMensaje: (datos) => {
        // Validar que los datos sean correctos
        if (!datos.nombre || !datos.email || !datos.mensaje) {
            const error = new Error('Faltan datos requeridos');
            error.statusCode = 400;
            throw error;
        }
        
        // Crear nuevo mensaje con ID y timestamp
        const nuevoMensaje = {
            id: contadorId++,
            ...datos,
            fecha: new Date().toISOString(),
            estado: 'recibido'
        };
        
        // Guardar en "base de datos"
        mensajes.push(nuevoMensaje);
        
        // Simular envío de email o procesamiento (async)
        console.log(`📧 Nuevo mensaje de ${datos.nombre} (${datos.email})`);
        console.log(`   Mensaje: ${datos.mensaje}`);
        
        return nuevoMensaje;
    },
    
    /**
     * Obtiene un mensaje por su ID
     * @param {number} id - ID del mensaje
     * @returns {Object|null} Mensaje encontrado o null
     */
    obtenerMensajePorId: (id) => {
        return mensajes.find(m => m.id === id) || null;
    },
    
    /**
     * Obtiene todos los mensajes
     * @returns {Array} Lista de todos los mensajes
     */
    obtenerTodos: () => {
        return mensajes;
    },
    
    /**
     * Obtiene mensajes por email
     * @param {string} email - Email del remitente
     * @returns {Array} Lista de mensajes del email
     */
    obtenerPorEmail: (email) => {
        return mensajes.filter(m => m.email === email);
    },
    
    /**
     * Actualiza el estado de un mensaje
     * @param {number} id - ID del mensaje
     * @param {string} nuevoEstado - Nuevo estado
     * @returns {Object} Mensaje actualizado
     */
    actualizarEstado: (id, nuevoEstado) => {
        const mensaje = mensajes.find(m => m.id === id);
        if (!mensaje) {
            const error = new Error(`Mensaje con ID ${id} no encontrado`);
            error.statusCode = 404;
            throw error;
        }
        
        mensaje.estado = nuevoEstado;
        mensaje.actualizado = new Date().toISOString();
        
        return mensaje;
    }
};

module.exports = contactoService;