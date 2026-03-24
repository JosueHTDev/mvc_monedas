const { Usuario } = require('../../models');

class AuthRepository {
  async findByUsername(username) {
    return await Usuario.findOne({ where: { username, activo: 1 } });
  }

  async findById(id) {
    return await Usuario.findByPk(id);
  }
}

module.exports = new AuthRepository();
