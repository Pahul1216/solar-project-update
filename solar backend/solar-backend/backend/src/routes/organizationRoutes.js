const express = require('express');
const { getOrganization, updateOrganization, getAllOrganizations } = require('../controllers/organizationController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/organizations/:id - Get organization by ID
router.get('/:id', getOrganization);

// PUT /api/organizations/:id - Update organization by ID
router.put('/:id', updateOrganization);

// GET /api/organizations - Get all organizations (admin only)
router.get('/', getAllOrganizations);

module.exports = router;