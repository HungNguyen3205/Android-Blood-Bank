const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const BloodStock = sequelize.define('BloodStock', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  blood_group: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  volume: {
    type: DataTypes.INTEGER,
    defaultValue: 0, // volume in mL
  },
}, {
  timestamps: true,
});

module.exports = BloodStock;
