const express = require('express');
const { 
  getCommunityStats, 
  getLeaderboard, 
  getTutorials
} = require('../controllers/communityController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// GET /api/community/stats - Get overall community statistics
router.get('/stats', getCommunityStats);

// GET /api/community/leaderboard - Get organization leaderboard
router.get('/leaderboard', getLeaderboard);

// GET /api/community/tutorials - Get educational resources
router.get('/tutorials', getTutorials);

module.exports = router;