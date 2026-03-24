const { ErrorLog } = require('../../models');

class ErrorRepository {
  async save({ mensaje, stack_trace, ruta, metodo }) {
    return await ErrorLog.create({ mensaje, stack_trace, ruta, metodo });
  }

  async getAll() {
    return await ErrorLog.findAll({ order: [['date_created', 'DESC']], limit: 100 });
  }
}

module.exports = new ErrorRepository();
