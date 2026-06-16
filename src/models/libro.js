const { DataTypes, Model } = require('sequelize');
const sequelize = require('../config/db');

class Libro extends Model {}

Libro.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    titulo: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    anio_publicacion: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    genero: {
      type: DataTypes.STRING(100),
      allowNull: true
    }
  },
  {
    sequelize,
    modelName: 'Libro',
    tableName: 'libros',
    timestamps: false
  }
);

module.exports = Libro;