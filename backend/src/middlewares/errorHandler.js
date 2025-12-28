const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  // Errores de Mongoose
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(val => val.message);
    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      errors: messages
    });
  }

  // Error de duplicado
  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      message: 'El valor ya existe en la base de datos',
      field: Object.keys(err.keyPattern)[0]
    });
  }

  // Error por defecto
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : {}
  });
};

module.exports = errorHandler;
