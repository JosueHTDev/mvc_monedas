const errorBusiness = require('../business/error/ErrorBusiness');

// Endpoint que genera un error intencional para probar el middleware
const triggerError = async (req, res, next) => {
  try {
    throw new Error('Error intencional de prueba - registrado en DB');
  } catch (err) {
    next(err);
  }
};

const getAll = async (req, res, next) => {
  try {
    res.json(await errorBusiness.getAll());
  } catch (err) {
    next(err);
  }
};

module.exports = { triggerError, getAll };
