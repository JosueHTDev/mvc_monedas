const sequelize = require('../config/database');
const { DataTypes } = require('sequelize');

const Pais = sequelize.define('pais', {
  id:     { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
}, { tableName: 'pais' });

const SerieNumismatica = sequelize.define('serie_numismatica', {
  id:      { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  pais_id: { type: DataTypes.INTEGER, allowNull: false },
  nombre:  { type: DataTypes.STRING(150), allowNull: false },
}, { tableName: 'serie_numismatica' });

const EstadoMoneda = sequelize.define('estado_moneda', {
  id:     { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
}, { tableName: 'estado_moneda' });

const EdicionEspecial = sequelize.define('edicion_especial', {
  id:     { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
}, { tableName: 'edicion_especial' });

const MaterialMoneda = sequelize.define('material_moneda', {
  id:     { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre: { type: DataTypes.STRING(100), allowNull: false },
}, { tableName: 'material_moneda' });

const MonedaColeccion = sequelize.define('moneda_coleccion', {
  id:          { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  nombre:      { type: DataTypes.STRING(200), allowNull: false },
  pais_id:     { type: DataTypes.INTEGER, allowNull: false },
  serie_id:    { type: DataTypes.INTEGER, allowNull: false },
  estado_id:   { type: DataTypes.INTEGER, allowNull: false },
  edicion_id:  { type: DataTypes.INTEGER, allowNull: false },
  material_id: { type: DataTypes.INTEGER, allowNull: false },
  user_create: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  user_update: { type: DataTypes.INTEGER, allowNull: true },
  date_created:{ type: DataTypes.DATE },
  date_update: { type: DataTypes.DATE },
}, { tableName: 'moneda_coleccion' });

const Usuario = sequelize.define('usuario', {
  id:            { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  username:      { type: DataTypes.STRING(100), allowNull: false, unique: true },
  password_hash: { type: DataTypes.STRING(300), allowNull: false },
  email:         { type: DataTypes.STRING(150) },
  activo:        { type: DataTypes.TINYINT, defaultValue: 1 },
  date_created:  { type: DataTypes.DATE },
}, { tableName: 'usuario' });

// ── ERROR LOG ─────────────────────────────────────────────────
const ErrorLog = sequelize.define('error_log', {
  id:          { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  mensaje:     { type: DataTypes.TEXT, allowNull: false },
  stack_trace: { type: DataTypes.TEXT },
  ruta:        { type: DataTypes.STRING(300) },
  metodo:      { type: DataTypes.STRING(20) },
  date_created:{ type: DataTypes.DATE },
}, { tableName: 'error_log' });

// ── RELACIONES ────────────────────────────────────────────────
Pais.hasMany(SerieNumismatica, { foreignKey: 'pais_id', as: 'series' });
SerieNumismatica.belongsTo(Pais, { foreignKey: 'pais_id', as: 'pais' });

MonedaColeccion.belongsTo(Pais,            { foreignKey: 'pais_id',     as: 'pais' });
MonedaColeccion.belongsTo(SerieNumismatica,{ foreignKey: 'serie_id',    as: 'serie' });
MonedaColeccion.belongsTo(EstadoMoneda,    { foreignKey: 'estado_id',   as: 'estado' });
MonedaColeccion.belongsTo(EdicionEspecial, { foreignKey: 'edicion_id',  as: 'edicion' });
MonedaColeccion.belongsTo(MaterialMoneda,  { foreignKey: 'material_id', as: 'material' });

module.exports = {
  sequelize,
  Pais,
  SerieNumismatica,
  EstadoMoneda,
  EdicionEspecial,
  MaterialMoneda,
  MonedaColeccion,
  Usuario,
  ErrorLog,
};
