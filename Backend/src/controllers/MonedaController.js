const monedaBusiness = require('../business/moneda/MonedaBusiness');

// ── MONEDA COLECCION ──────────────────────────────────────────
const getAll = async (req, res, next) => {
  try { res.json(await monedaBusiness.getAll()); }
  catch (err) { next(err); }
};

const getById = async (req, res, next) => {
  try { res.json(await monedaBusiness.getById(req.params.id)); }
  catch (err) { next(err); }
};

const create = async (req, res, next) => {
  try {
    const moneda = await monedaBusiness.create({ ...req.body, user_create: req.user.id });
    res.status(201).json(moneda);
  } catch (err) { next(err); }
};

const update = async (req, res, next) => {
  try {
    const moneda = await monedaBusiness.update(req.params.id, { ...req.body, user_update: req.user.id });
    res.json(moneda);
  } catch (err) { next(err); }
};

const remove = async (req, res, next) => {
  try { await monedaBusiness.delete(req.params.id); res.status(204).send(); }
  catch (err) { next(err); }
};

// ── AUXILIARES ────────────────────────────────────────────────
const getPaises    = async (req, res, next) => { try { res.json(await monedaBusiness.getAllPaises());    } catch(e){ next(e); } };
const getSeries    = async (req, res, next) => { try { res.json(await monedaBusiness.getAllSeries());    } catch(e){ next(e); } };
const getSeriesByPais = async (req, res, next) => { try { res.json(await monedaBusiness.getSeriesByPais(req.params.paisId)); } catch(e){ next(e); } };
const getEstados   = async (req, res, next) => { try { res.json(await monedaBusiness.getAllEstados());   } catch(e){ next(e); } };
const getEdiciones = async (req, res, next) => { try { res.json(await monedaBusiness.getAllEdiciones()); } catch(e){ next(e); } };
const getMateriales= async (req, res, next) => { try { res.json(await monedaBusiness.getAllMateriales());} catch(e){ next(e); } };

module.exports = { getAll, getById, create, update, remove, getPaises, getSeries, getSeriesByPais, getEstados, getEdiciones, getMateriales };
