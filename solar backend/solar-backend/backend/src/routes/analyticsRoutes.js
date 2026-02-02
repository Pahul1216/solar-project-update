const express = require('express');
const { getForecastData, getYieldTrends, getPanelPerformance } = require('../controllers/analyticsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/analytics/forecast - Get forecast vs actual data
router.get('/forecast', getForecastData);

// GET /api/analytics/yield-trends - Get monthly yield and efficiency trends
router.get('/yield-trends', getYieldTrends);

// GET /api/analytics/panel-performance - Get individual panel performance data
router.get('/panel-performance', getPanelPerformance);

module.exports = router;