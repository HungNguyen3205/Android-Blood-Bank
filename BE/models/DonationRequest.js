const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');
const User = require('./User');

const DonationRequest = sequelize.define('DonationRequest', {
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
  donation_date: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'pending', // pending, approved, completed, cancelled
  },
  volume: {
    type: DataTypes.INTEGER,
    defaultValue: 350, // default donation volume in mL
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  timestamps: true,
});

DonationRequest.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(DonationRequest, { foreignKey: 'user_id', as: 'donationRequests' });

module.exports = DonationRequest;
