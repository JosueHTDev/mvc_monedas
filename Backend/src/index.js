const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { sequelize } = require('./models');
const authRoutes   = require('./routes/authRoutes');
const monedaRoutes = require('./routes/monedaRoutes');
const errorRoutes  = require('./routes/errorRoutes');
const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();

app.use(cors({ origin: '*' }));

app.use(express.json());

app.use('/api/auth',   authRoutes);
app.use('/api/moneda', monedaRoutes);
app.use('/api/errors', errorRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión a MySQL establecida');
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Error al conectar la base de datos:', err.message);
    process.exit(1);
  }
})();
