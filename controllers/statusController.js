/**
 * Controlador para las rutas de status
 * Maneja las solicitudes de verificación del servidor
 */
const statusController = {
    /**
     * Verifica el estado del servidor
     * GET /api/status
     */
    getStatus: (req, res) => {
        res.status(200).json({
            success: true,
            status: 'OK',
            timestamp: new Date().toISOString(),
            uptime: process.uptime(),
            memoryUsage: process.memoryUsage(),
            version: process.version,
            environment: process.env.NODE_ENV || 'development'
        });
    },
    
    /**
     * Verifica el estado detallado del servidor
     * GET /api/status/detalles
     */
    getDetalles: (req, res) => {
        const detalles = {
            success: true,
            servidor: {
                nombre: 'Servidor Express',
                puerto: process.env.PORT || 3000,
                entorno: process.env.NODE_ENV || 'development'
            },
            sistema: {
                plataforma: process.platform,
                arquitectura: process.arch,
                memoria_total: process.memoryUsage().heapTotal,
                memoria_usada: process.memoryUsage().heapUsed
            },
            hora_servidor: new Date().toISOString()
        };
        res.status(200).json(detalles);
    }
};

module.exports = statusController;