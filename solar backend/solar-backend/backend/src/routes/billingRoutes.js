const express = require('express');
const { 
  getCreditBalance, 
  getCreditHistory, 
  transferCredits,
  getBillingHistory
} = require('../controllers/billingController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/credits/balance - Get current credit balance
router.get('/balance', getCreditBalance);

// GET /api/credits/history - Get credit transaction history
router.get('/history', getCreditHistory);

// POST /api/credits/transfer - Transfer credits to another organization
router.post('/transfer', transferCredits);

// GET /api/billing/history - Get billing history
router.get('/billing-history', getBillingHistory);

module.exports = router;