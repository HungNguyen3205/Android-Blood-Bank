const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const User = require('../models/User');
const DonationRequest = require('../models/DonationRequest');
const ProcurementRequest = require('../models/ProcurementRequest');
const BloodStock = require('../models/BloodStock');
const { JWT_SECRET } = require('../middleware/auth');

exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;

    const admin = await Admin.findOne({
      where: {
        [Op.or]: [
          { username: username },
          { email: username }
        ]
      }
    });
    if (!admin) {
      return res.status(400).json({ status: false, message: 'Invalid admin credentials' });
    }

    if (admin.status !== 1) {
      return res.status(403).json({ status: false, message: 'Admin account is locked' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ status: false, message: 'Invalid admin credentials' });
    }

    const token = jwt.sign({ id: admin.id, username: admin.username, role: 'admin' }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(200).json({ status: true, message: 'Admin login successful', token, data: admin });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.checkTokenAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.admin.id, { attributes: { exclude: ['password'] } });
    if (!admin) {
      return res.status(404).json({ status: false, message: 'Invalid token' });
    }
    return res.status(200).json({ status: true, message: 'Token is valid', data: admin });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.admin.id, { attributes: { exclude: ['password'] } });
    return res.status(200).json({ status: true, data: admin });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const admin = await Admin.findByPk(req.admin.id);
    await admin.update({ name: name || admin.name, email: email || admin.email });
    return res.status(200).json({ status: true, message: 'Profile updated successfully', data: admin });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.changePassword = async (req, res) => {
  try {
    const { old_password, new_password } = req.body;
    const admin = await Admin.findByPk(req.admin.id);
    const isMatch = await bcrypt.compare(old_password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ status: false, message: 'Old password is incorrect' });
    }
    const hashedPassword = await bcrypt.hash(new_password, 10);
    await admin.update({ password: hashedPassword });
    return res.status(200).json({ status: true, message: 'Password changed successfully' });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

// USER MANAGEMENT
exports.getDataUsers = async (req, res) => {
  try {
    const users = await User.findAll({ order: [['createdAt', 'DESC']] });
    return res.status(200).json({ status: true, data: users });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { id, name, phone, address, blood_group, age, gender, weight, health_status } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found' });
    }
    await user.update({ name, phone, address, blood_group, age, gender, weight, health_status });
    return res.status(200).json({ status: true, message: 'User updated successfully', data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.changeStatusUser = async (req, res) => {
  try {
    const { id } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found' });
    }
    const newStatus = user.status === 1 ? 0 : 1;
    await user.update({ status: newStatus });
    return res.status(200).json({ status: true, message: 'Status updated successfully', data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

// DONATION REQUEST MANAGEMENT
exports.getDataDonations = async (req, res) => {
  try {
    const donations = await DonationRequest.findAll({
      include: [{ model: User, as: 'user', attributes: ['name', 'phone', 'address', 'blood_group'] }],
      order: [['createdAt', 'DESC']]
    });
    return res.status(200).json({ status: true, data: donations });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateDonationStatus = async (req, res) => {
  try {
    const { id, status } = req.body; // status: approved, completed, cancelled
    const donation = await DonationRequest.findByPk(id, {
      include: [{ model: User, as: 'user' }]
    });
    if (!donation) {
      return res.status(404).json({ status: false, message: 'Donation request not found' });
    }

    const oldStatus = donation.status;
    await donation.update({ status });

    // If status transitioned to completed, add blood volume to stock
    if (status === 'completed' && oldStatus !== 'completed') {
      const bloodGroup = donation.user.blood_group;
      const vol = donation.volume || 350;

      const [stock, created] = await BloodStock.findOrCreate({
        where: { blood_group: bloodGroup },
        defaults: { volume: 0 }
      });
      await stock.increment('volume', { by: vol });
    }

    return res.status(200).json({ status: true, message: `Request marked as ${status}`, data: donation });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

// PROCUREMENT REQUEST MANAGEMENT
exports.getDataProcurements = async (req, res) => {
  try {
    const procurements = await ProcurementRequest.findAll({
      include: [{ model: User, as: 'user', attributes: ['name', 'phone', 'address'] }],
      order: [['createdAt', 'DESC']]
    });
    return res.status(200).json({ status: true, data: procurements });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateProcurementStatus = async (req, res) => {
  try {
    const { id, status } = req.body; // status: approved, completed, cancelled
    const procurement = await ProcurementRequest.findByPk(id);
    if (!procurement) {
      return res.status(404).json({ status: false, message: 'Procurement request not found' });
    }

    const oldStatus = procurement.status;

    if (status === 'completed' && oldStatus !== 'completed') {
      const stock = await BloodStock.findOne({ where: { blood_group: procurement.blood_group } });
      if (!stock || stock.volume < procurement.volume_needed) {
        return res.status(400).json({ status: false, message: `Insufficient stock for group ${procurement.blood_group}. Available: ${stock ? stock.volume : 0}mL` });
      }
      await stock.decrement('volume', { by: procurement.volume_needed });
    }

    await procurement.update({ status });
    return res.status(200).json({ status: true, message: `Request marked as ${status}`, data: procurement });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

// BLOOD STOCK MANAGEMENT
exports.getDataStock = async (req, res) => {
  try {
    const stock = await BloodStock.findAll();
    return res.status(200).json({ status: true, data: stock });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateStock = async (req, res) => {
  try {
    const { blood_group, volume } = req.body;
    const [stock, created] = await BloodStock.findOrCreate({
      where: { blood_group },
      defaults: { volume: 0 }
    });
    await stock.update({ volume });
    return res.status(200).json({ status: true, message: 'Stock updated successfully', data: stock });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

// STATISTICS
exports.getDashboardStats = async (req, res) => {
  try {
    const totalUsers = await User.count();
    const totalDonations = await DonationRequest.count();
    const totalProcurements = await ProcurementRequest.count();
    const stock = await BloodStock.findAll();

    const pendingDonations = await DonationRequest.count({ where: { status: 'pending' } });
    const pendingProcurements = await ProcurementRequest.count({ where: { status: 'pending' } });

    return res.status(200).json({
      status: true,
      stats: {
        totalUsers,
        totalDonations,
        totalProcurements,
        pendingDonations,
        pendingProcurements
      },
      stock
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
