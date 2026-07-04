const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/AdminController');
const { authAdmin } = require('../middleware/auth');

// Public admin login
router.post('/login', AdminController.loginAdmin);

// Protected admin routes
router.get('/check-token', authAdmin, AdminController.checkTokenAdmin);
router.get('/profile/data', authAdmin, AdminController.getProfile);
router.post('/profile/update', authAdmin, AdminController.updateProfile);
router.post('/profile/change-password', authAdmin, AdminController.changePassword);

// Users management
router.get('/users/data', authAdmin, AdminController.getDataUsers);
router.post('/users/update', authAdmin, AdminController.updateUser);
router.post('/users/change-status', authAdmin, AdminController.changeStatusUser);

// Donation management
router.get('/donations/data', authAdmin, AdminController.getDataDonations);
router.post('/donations/update-status', authAdmin, AdminController.updateDonationStatus);

// Procurement management
router.get('/procurements/data', authAdmin, AdminController.getDataProcurements);
router.post('/procurements/update-status', authAdmin, AdminController.updateProcurementStatus);

// Blood Stock management
router.get('/stock/data', authAdmin, AdminController.getDataStock);
router.post('/stock/update', authAdmin, AdminController.updateStock);

// Analytics
router.get('/dashboard/stats', authAdmin, AdminController.getDashboardStats);

module.exports = router;
