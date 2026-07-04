const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const ProcurementRequest = sequelize.define('ProcurementRequest', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id',
    },
  },
  blood_group: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  volume_needed: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  date_needed: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending', // pending, approved, completed, cancelled
  },
  doctor_note: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  timestamps: true,
});

ProcurementRequest.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(ProcurementRequest, { foreignKey: 'user_id', as: 'procurementRequests' });

module.exports = ProcurementRequest;
