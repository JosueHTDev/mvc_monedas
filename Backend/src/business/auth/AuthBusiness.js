const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const authRepository = require('../../repositories/auth/AuthRepository');
require('dotenv').config();

class AuthBusiness {
  async login(username, password) {
    const usuario = await authRepository.findByUsername(username);
    if (!usuario) throw new Error('Credenciales inválidas');

    const valid = await bcrypt.compare(password, usuario.password_hash);
    if (!valid) throw new Error('Credenciales inválidas');

    const payload = { id: usuario.id, username: usuario.username };
    const token = jwt.sign(payload, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN,
    });

    return { token, usuario: { id: usuario.id, username: usuario.username, email: usuario.email } };
  }

  verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
  }
}

module.exports = new AuthBusiness();
