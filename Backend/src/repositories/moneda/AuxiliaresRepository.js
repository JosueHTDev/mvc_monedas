const CrudRepository = require('../general/CrudRepository');
const { Pais, SerieNumismatica, EstadoMoneda, EdicionEspecial, MaterialMoneda } = require('../../models');

class PaisRepository extends CrudRepository {
  constructor() { super(Pais); }
}

class SerieRepository extends CrudRepository {
  constructor() { super(SerieNumismatica); }

  async getBySerie(paisId) {
    return await SerieNumismatica.findAll({ where: { pais_id: paisId } });
  }
}

class EstadoRepository extends CrudRepository {
  constructor() { super(EstadoMoneda); }
}

class EdicionRepository extends CrudRepository {
  constructor() { super(EdicionEspecial); }
}

class MaterialRepository extends CrudRepository {
  constructor() { super(MaterialMoneda); }
}

module.exports = {
  paisRepository:    new PaisRepository(),
  serieRepository:   new SerieRepository(),
  estadoRepository:  new EstadoRepository(),
  edicionRepository: new EdicionRepository(),
  materialRepository:new MaterialRepository(),
};
