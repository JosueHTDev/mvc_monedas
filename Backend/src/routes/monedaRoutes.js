const express = require('express');
const router = express.Router();
const auth = require('../middlewares/authMiddleware');
const {
  getAll, getById, create, update, remove,
  getPaises, getSeries, getSeriesByPais,
  getEstados, getEdiciones, getMateriales,
} = require('../controllers/MonedaController');

// Todos los endpoints requieren token
router.use(auth);

// CRUD moneda_coleccion
router.get('/',        getAll);
router.get('/:id',     getById);
router.post('/',       create);
router.put('/:id',     update);
router.delete('/:id',  remove);

// Auxiliares
router.get('/aux/paises',           getPaises);
router.get('/aux/series',           getSeries);
router.get('/aux/series/:paisId',   getSeriesByPais);
router.get('/aux/estados',          getEstados);
router.get('/aux/ediciones',        getEdiciones);
router.get('/aux/materiales',       getMateriales);

module.exports = router;
