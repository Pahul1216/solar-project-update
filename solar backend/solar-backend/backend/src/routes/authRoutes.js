const express = require('express');
const { register, login, logout } = require('../controllers/authController');

const router = express.Router();

// POST /api/auth/register - Register new user
router.post('/register', register);

// POST /api/auth/login - Login existing user
router.post('/login', login);

// POST /api/auth/logout - Logout user
router.post('/logout', logout);

module.exports = router;