const CrudRepository = require('../general/CrudRepository');
const { MonedaColeccion, Pais, SerieNumismatica, EstadoMoneda, EdicionEspecial, MaterialMoneda } = require('../../models');

class MonedaRepository extends CrudRepository {
  constructor() {
    super(MonedaColeccion);
  }

  async getAll() {
    return await MonedaColeccion.findAll({
      include: [
        { model: Pais,             as: 'pais',     attributes: ['id', 'nombre'] },
        { model: SerieNumismatica, as: 'serie',    attributes: ['id', 'nombre'] },
        { model: EstadoMoneda,     as: 'estado',   attributes: ['id', 'nombre'] },
        { model: EdicionEspecial,  as: 'edicion',  attributes: ['id', 'nombre'] },
        { model: MaterialMoneda,   as: 'material', attributes: ['id', 'nombre'] },
      ],
    });
  }

  async getById(id) {
    return await MonedaColeccion.findByPk(id, {
      include: [
        { model: Pais,             as: 'pais',     attributes: ['id', 'nombre'] },
        { model: SerieNumismatica, as: 'serie',    attributes: ['id', 'nombre'] },
        { model: EstadoMoneda,     as: 'estado',   attributes: ['id', 'nombre'] },
        { model: EdicionEspecial,  as: 'edicion',  attributes: ['id', 'nombre'] },
        { model: MaterialMoneda,   as: 'material', attributes: ['id', 'nombre'] },
      ],
    });
  }
}

module.exports = new MonedaRepository();
