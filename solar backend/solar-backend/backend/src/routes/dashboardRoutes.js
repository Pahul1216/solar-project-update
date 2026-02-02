const express = require('express');
const { getMetrics, getTrends, getAlerts } = require('../controllers/dashboardController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/dashboard/metrics - Get current metrics for user's organization
router.get('/metrics', getMetrics);

// GET /api/dashboard/trends - Get energy trends (with query param for time range)
router.get('/trends', getTrends);

// GET /api/dashboard/alerts - Get recent alerts for user's organization
router.get('/alerts', getAlerts);

module.exports = router;