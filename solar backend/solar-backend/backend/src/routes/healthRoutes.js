const express = require('express');
const { 
  getSystemStatus, 
  getPanelDetails, 
  getAnomalies, 
  requestMaintenance 
} = require('../controllers/healthController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/health/status - Get overall system health status
router.get('/status', getSystemStatus);

// GET /api/health/panels - Get detailed panel health information
router.get('/panels', getPanelDetails);

// GET /api/health/anomalies - Get recent system anomalies
router.get('/anomalies', getAnomalies);

// POST /api/health/maintenance-request - Request maintenance for an installation
router.post('/maintenance-request', requestMaintenance);

module.exports = router;