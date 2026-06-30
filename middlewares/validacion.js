/**
 * Middleware para validar datos de contacto
 * Verifica que todos los campos requeridos estén presentes
 */
const validarContacto = (req, res, next) => {
    const { nombre, email, mensaje } = req.body;
    
    // Array para almacenar errores de validación
    const errores = [];
    
    // Validar nombre
    if (!nombre) {
        errores.push('El campo "nombre" es obligatorio');
    } else if (nombre.length < 3) {
        errores.push('El nombre debe tener al menos 3 caracteres');
    }
    
    // Validar email
    if (!email) {
        errores.push('El campo "email" es obligatorio');
    } else if (!validarEmail(email)) {
        errores.push('El formato del email no es válido');
    }
    
    // Validar mensaje
    if (!mensaje) {
        errores.push('El campo "mensaje" es obligatorio');
    } else if (mensaje.length < 10) {
        errores.push('El mensaje debe tener al menos 10 caracteres');
    }
    
    // Si hay errores, responder con 400
    if (errores.length > 0) {
        const error = new Error('Errores de validación');
        error.statusCode = 400;
        error.detalles = errores;
        return next(error);
    }
    
    // Si todo está bien, continuar
    next();
};

/**
 * Función auxiliar para validar formato de email
 */
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

module.exports = { validarContacto };