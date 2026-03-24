const monedaRepository = require('../../repositories/moneda/MonedaRepository');
const { paisRepository, serieRepository, estadoRepository, edicionRepository, materialRepository } = require('../../repositories/moneda/AuxiliaresRepository');

class MonedaBusiness {
  // ── MONEDA COLECCION ──────────────────────────────────────
  async getAll()     { return await monedaRepository.getAll(); }
  async getById(id)  {
    const m = await monedaRepository.getById(id);
    if (!m) throw new Error('Moneda no encontrada');
    return m;
  }
  async create(data) { return await monedaRepository.create(data); }
  async update(id, data) {
    await this.getById(id); // valida existencia
    return await monedaRepository.update(id, data);
  }
  async delete(id) {
    await this.getById(id);
    await monedaRepository.delete(id);
  }

  // ── AUXILIARES ────────────────────────────────────────────
  async getAllPaises()    { return await paisRepository.getAll(); }
  async getAllSeries()    { return await serieRepository.getAll(); }
  async getSeriesByPais(paisId) { return await serieRepository.getBySerie(paisId); }
  async getAllEstados()   { return await estadoRepository.getAll(); }
  async getAllEdiciones() { return await edicionRepository.getAll(); }
  async getAllMateriales(){ return await materialRepository.getAll(); }
}

module.exports = new MonedaBusiness();
