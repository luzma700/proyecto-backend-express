/**
 * Middleware personalizado para logging de peticiones
 * Registra información de cada solicitud HTTP
 */
const logger = (req, res, next) => {
    const start = Date.now();
    
    // Capturar la respuesta original para logging después de enviar
    const originalSend = res.send;
    res.send = function(data) {
        const duration = Date.now() - start;
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${res.statusCode} - ${duration}ms`);
        console.log(`   Headers: ${JSON.stringify(req.headers)}`);
        if (req.body && Object.keys(req.body).length > 0) {
            console.log(`   Body: ${JSON.stringify(req.body)}`);
        }
        return originalSend.call(this, data);
    };
    
    next();
};

module.exports = { logger };