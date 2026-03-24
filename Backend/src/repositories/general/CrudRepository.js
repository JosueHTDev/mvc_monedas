/**
 * CrudRepository genérico - misma lógica que ICrudRepository<T> del proyecto .NET
 * Se extiende para cada entidad específica.
 */
class CrudRepository {
  constructor(model) {
    this.model = model;
  }

  async getAll(options = {}) {
    return await this.model.findAll(options);
  }

  async getById(id, options = {}) {
    return await this.model.findByPk(id, options);
  }

  async create(data) {
    return await this.model.create(data);
  }

  async update(id, data) {
    const record = await this.model.findByPk(id);
    if (!record) throw new Error('Registro no encontrado');
    await record.update(data);
    return record;
  }

  async delete(id) {
    const record = await this.model.findByPk(id);
    if (!record) throw new Error('Registro no encontrado');
    await record.destroy();
  }
}

module.exports = CrudRepository;
