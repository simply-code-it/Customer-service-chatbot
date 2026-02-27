const express = require('express');
const authController = require('../controllers/authController');
const authenticateToken = require('../middleware/authenticate');

const router = express.Router();

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected routes
router.get('/verify', authenticateToken, authController.verifyToken);

module.exports = router;
