const express = require('express');
const router = express.Router();
const UserController = require('../controllers/UserController');
const { authUser } = require('../middleware/auth');

// Public user routes
router.post('/register', UserController.register);
router.post('/login', UserController.login);
router.post('/donors/search', UserController.searchDonors);

// Protected user routes
router.get('/check-token', authUser, UserController.checkToken);
router.get('/profile/data', authUser, UserController.getProfile);
router.post('/profile/update', authUser, UserController.updateProfile);

module.exports = router;
