const Organization = require('../models/Organization');
const SolarPanel = require('../models/SolarPanel');
const EnergyReading = require('../models/EnergyReading');
const CreditTransaction = require('../models/CreditTransaction');
const { aggregateCommunityStats, rankOrganizations, formatTutorialData } = require('../utils/communityUtils');

// @desc    Get overall community statistics
// @route   GET /api/community/stats
// @access  Private
const getCommunityStats = async (req, res) => {
  try {
    const userRole = req.user.role;
    const orgId = req.user.organization;
    
    // Calculate overall community statistics
    const stats = await aggregateCommunityStats(userRole, orgId);
    
    res.json(stats);
  } catch (error) {
    console.error('Get community stats error:', error);
    res.status(500).json({ message: 'Server error while fetching community statistics' });
  }
};

// @desc    Get organization leaderboard
// @route   GET /api/community/leaderboard
// @access  Private
const getLeaderboard = async (req, res) => {
  try {
    const userRole = req.user.role;
    const orgId = req.user.organization;
    
    // Get ranking criteria from query params (default to energy)
    const sortBy = req.query.sortBy || 'energy';
    
    // Rank organizations
    const leaderboard = await rankOrganizations(sortBy, userRole, orgId);
    
    res.json(leaderboard);
  } catch (error) {
    console.error('Get leaderboard error:', error);
    res.status(500).json({ message: 'Server error while fetching leaderboard' });
  }
};

// @desc    Get educational tutorials/resources
// @route   GET /api/community/tutorials
// @access  Private
const getTutorials = async (req, res) => {
  try {
    // Get tutorial data (static/hardcoded)
    const tutorials = formatTutorialData();
    
    res.json(tutorials);
  } catch (error) {
    console.error('Get tutorials error:', error);
    res.status(500).json({ message: 'Server error while fetching tutorials' });
  }
};

module.exports = {
  getCommunityStats,
  getLeaderboard,
  getTutorials
};