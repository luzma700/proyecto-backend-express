/**
 * Middleware global de manejo de errores
 * Captura todos los errores y envía respuestas estructuradas
 */
const errorHandler = (err, req, res, next) => {
    // Determinar el código de estado
    const statusCode = err.statusCode || 500;
    const message = err.message || 'Error interno del servidor';
    
    // Log del error
    console.error(`❌ Error: ${message}`);
    console.error(`   Status: ${statusCode}`);
    console.error(`   Ruta: ${req.method} ${req.url}`);
    console.error(`   Stack: ${err.stack}`);
    
    // Respuesta al cliente
    res.status(statusCode).json({
        success: false,
        error: {
            message: message,
            statusCode: statusCode,
            // En desarrollo mostrar más detalles
            ...(process.env.NODE_ENV === 'development' && { 
                stack: err.stack 
            })
        }
    });
};

module.exports = { errorHandler };