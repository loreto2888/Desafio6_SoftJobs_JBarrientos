const errorHandler = (err, req, res, next) => {
  console.error('Error en el servidor:', err);

  const status = err.status || err.statusCode || 500;
  const message = err.message || 'Error interno del servidor';

  res.status(status).json({ error: message });
};

module.exports = errorHandler;
