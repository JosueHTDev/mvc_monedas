const errorBusiness = require('../business/error/ErrorBusiness');

// Middleware de manejo de errores global (debe tener 4 parámetros)
const errorMiddleware = async (err, req, res, next) => {
  console.error('[ERROR]', err.message);

  // Guardar en base de datos
  try {
    await errorBusiness.save({
      mensaje:     err.message || 'Error desconocido',
      stack_trace: err.stack   || null,
      ruta:        req.originalUrl,
      metodo:      req.method,
    });
  } catch (dbErr) {
    console.error('[ERROR] No se pudo guardar el error en DB:', dbErr.message);
  }

  const status = err.status || 500;
  res.status(status).json({
    message: err.message || 'Error interno del servidor',
    status,
  });
};

module.exports = errorMiddleware;
