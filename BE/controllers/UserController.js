const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Op } = require('sequelize');
const User = require('../models/User');
const { JWT_SECRET } = require('../middleware/auth');

exports.register = async (req, res) => {
  try {
    const { username, email, password, name, phone, address, blood_group, age, gender, weight, health_status } = req.body;

    const existingUser = await User.findOne({ where: { [Op.or]: [{ username }, { email }] } });
    if (existingUser) {
      return res.status(400).json({ status: false, message: 'Username or email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      name,
      phone,
      address,
      blood_group,
      age,
      gender,
      weight,
      health_status,
      status: 1
    });

    return res.status(201).json({ status: true, message: 'Registered successfully', data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({
      where: {
        [Op.or]: [
          { username: username },
          { email: username }
        ]
      }
    });
    if (!user) {
      return res.status(400).json({ status: false, message: 'Invalid username or password' });
    }

    if (user.status !== 1) {
      return res.status(403).json({ status: false, message: 'Your account is locked' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ status: false, message: 'Invalid username or password' });
    }

    const token = jwt.sign({ id: user.id, username: user.username, role: 'user' }, JWT_SECRET, { expiresIn: '7d' });

    return res.status(200).json({ status: true, message: 'Login successful', token, data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found' });
    }
    return res.status(200).json({ status: true, data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, address, blood_group, age, gender, weight, health_status } = req.body;
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ status: false, message: 'User not found' });
    }

    await user.update({
      name: name || user.name,
      phone: phone || user.phone,
      address: address || user.address,
      blood_group: blood_group || user.blood_group,
      age: age || user.age,
      gender: gender || user.gender,
      weight: weight || user.weight,
      health_status: health_status || user.health_status,
    });

    return res.status(200).json({ status: true, message: 'Profile updated successfully', data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.searchDonors = async (req, res) => {
  try {
    const { blood_group, address } = req.body;
    const whereClause = { status: 1 };

    if (blood_group) {
      whereClause.blood_group = blood_group;
    }
    if (address) {
      whereClause.address = { [Op.like]: `%${address}%` };
    }

    const donors = await User.findAll({
      where: whereClause,
      attributes: ['id', 'name', 'phone', 'address', 'blood_group', 'age', 'gender', 'weight', 'health_status']
    });

    return res.status(200).json({ status: true, data: donors });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.checkToken = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, { attributes: { exclude: ['password'] } });
    if (!user) {
      return res.status(404).json({ status: false, message: 'Invalid token' });
    }
    return res.status(200).json({ status: true, message: 'Token is valid', data: user });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
