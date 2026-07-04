const DonationRequest = require('../models/DonationRequest');
const ProcurementRequest = require('../models/ProcurementRequest');
const BloodStock = require('../models/BloodStock');
const User = require('../models/User');

exports.createDonationRequest = async (req, res) => {
  try {
    const { donation_date, volume, notes } = req.body;
    const request = await DonationRequest.create({
      user_id: req.user.id,
      donation_date,
      volume: volume || 350,
      notes,
      status: 'pending'
    });
    return res.status(201).json({ status: true, message: 'Donation request registered successfully', data: request });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.createProcurementRequest = async (req, res) => {
  try {
    const { blood_group, volume_needed, date_needed, doctor_note } = req.body;
    const request = await ProcurementRequest.create({
      user_id: req.user.id,
      blood_group,
      volume_needed,
      date_needed,
      doctor_note,
      status: 'pending'
    });
    return res.status(201).json({ status: true, message: 'Procurement request submitted successfully', data: request });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.getUserRequests = async (req, res) => {
  try {
    const donations = await DonationRequest.findAll({
      where: { user_id: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    const procurements = await ProcurementRequest.findAll({
      where: { user_id: req.user.id },
      order: [['createdAt', 'DESC']]
    });
    return res.status(200).json({
      status: true,
      donations,
      procurements
    });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};

exports.getBloodStockPublic = async (req, res) => {
  try {
    const stock = await BloodStock.findAll();
    return res.status(200).json({ status: true, data: stock });
  } catch (error) {
    return res.status(500).json({ status: false, message: error.message });
  }
};
