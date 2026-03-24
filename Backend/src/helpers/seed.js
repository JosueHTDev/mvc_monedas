const bcrypt = require('bcryptjs');
const { Usuario, sequelize } = require('../models');
require('dotenv').config();

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Conectado a la base de datos...');

    const hash = await bcrypt.hash('Admin123*', 11);

    const [usuario, created] = await Usuario.findOrCreate({
      where: { username: 'admin' },
      defaults: {
        username:      'admin',
        password_hash: hash,
        email:         'admin@numismatica.com',
        activo:        1,
      },
    });

    if (!created) {
      await usuario.update({ password_hash: hash });
      console.log('Usuario admin actualizado con nueva contraseña.');
    } else {
      console.log('Usuario admin creado exitosamente.');
    }

    console.log('Credenciales: admin / Admin123*');
    process.exit(0);
  } catch (err) {
    console.error('Error en seed:', err.message);
    process.exit(1);
  }
})();
