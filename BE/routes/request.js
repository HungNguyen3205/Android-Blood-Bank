const express = require('express');
const router = express.Router();
const RequestController = require('../controllers/RequestController');
const { authUser } = require('../middleware/auth');

// Public blood stock info
router.get('/stock/public', RequestController.getBloodStockPublic);

// Protected donation/procurement endpoints
router.post('/donation/create', authUser, RequestController.createDonationRequest);
router.post('/procurement/create', authUser, RequestController.createProcurementRequest);
router.get('/history', authUser, RequestController.getUserRequests);

module.exports = router;
