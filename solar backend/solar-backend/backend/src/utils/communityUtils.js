const Organization = require('../models/Organization');
const SolarPanel = require('../models/SolarPanel');
const EnergyReading = require('../models/EnergyReading');
const CreditTransaction = require('../models/CreditTransaction');

// Aggregate community statistics
const aggregateCommunityStats = async (userRole, orgId) => {
  try {
    let organizationQuery = {};
    let panelQuery = {};
    
    // For government users, get all organizations and panels
    if (userRole === 'government') {
      organizationQuery = {};
      panelQuery = {};
    } else {
      // Regular users can only see their own organization's data
      organizationQuery = { _id: orgId };
      panelQuery = { organization: orgId };
    }
    
    // Get organizations based on user role
    const organizations = await Organization.find(organizationQuery);
    const orgIds = organizations.map(org => org._id);
    
    // For regular users, we need to adjust the panel query to use the orgId directly
    if (userRole !== 'government') {
      panelQuery = { organization: orgId };
    }
    
    const panels = await SolarPanel.find(panelQuery);
    const totalInstallations = panels.length;
    
    // Calculate total capacity
    const totalCapacity = panels.reduce((sum, panel) => 
      sum + (panel.capacity || 0), 0);
    
    // Get recent energy readings (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    let readingQuery = {};
    if (userRole === 'government') {
      // Government users can see all readings
      readingQuery = {
        panel: { $in: panels.map(p => p._id) },
        timestamp: { $gte: thirtyDaysAgo }
      };
    } else {
      // Regular users can only see readings from their panels
      readingQuery = {
        panel: { $in: panels.map(p => p._id) },
        timestamp: { $gte: thirtyDaysAgo }
      };
    }
    
    const recentReadings = await EnergyReading.find(readingQuery);
    
    // Calculate total energy generated
    const totalEnergyGenerated = recentReadings.reduce((sum, reading) => 
      sum + (reading.energyProduced || 0), 0);
    
    // Calculate CO2 saved (approximate conversion)
    const co2Saved = totalEnergyGenerated * 0.5; // 0.5 kg CO2 per kWh
    
    // Get credit transactions for the organizations
    let creditTransactionQuery = {};
    if (userRole === 'government') {
      // Government users can see all transactions
      creditTransactionQuery = {};
    } else {
      // Regular users can only see transactions involving their organization
      creditTransactionQuery = {
        $or: [
          { receiverOrganization: orgId },
          { senderOrganization: orgId }
        ]
      };
    }
    
    const creditTransactions = await CreditTransaction.find(creditTransactionQuery);
    
    // Calculate total credits shared
    const totalCreditsShared = creditTransactions
      .filter(tx => tx.type === 'share')
      .reduce((sum, tx) => sum + tx.amount, 0);
    
    return {
      totalMembers: organizations.length,
      totalInstallations: totalInstallations,
      totalCapacityKW: parseFloat(totalCapacity.toFixed(2)),
      totalEnergyGeneratedKWh: parseFloat(totalEnergyGenerated.toFixed(2)),
      co2SavedKG: parseFloat(co2Saved.toFixed(2)),
      totalCreditsShared: parseFloat(totalCreditsShared.toFixed(2))
    };
  } catch (error) {
    console.error('Error aggregating community stats:', error);
    throw error;
  }
};

// Rank organizations for leaderboard
const rankOrganizations = async (sortBy = 'energy', userRole, orgId) => {
  try {
    let organizationQuery = {};
    
    // For government users, get all organizations
    if (userRole === 'government') {
      // Government users can see all organizations
      organizationQuery = {};
    } else {
      // Regular users can only see their own organization
      organizationQuery = { _id: orgId };
    }
    
    // Get organizations based on user role
    const organizations = await Organization.find(organizationQuery);
    
    // Calculate metrics for each organization
    const orgMetrics = await Promise.all(organizations.map(async (org) => {
      // Get panels for this organization
      const panels = await SolarPanel.find({ organization: org._id });
      const panelIds = panels.map(panel => panel._id);
      
      if (panelIds.length === 0) {
        return {
          organization: org,
          energyGenerated: 0,
          creditsEarned: 0
        };
      }
      
      // Get energy readings for this organization's panels
      const readings = await EnergyReading.find({
        panel: { $in: panelIds }
      });
      
      // Calculate total energy generated
      const energyGenerated = readings.reduce((sum, reading) => 
        sum + (reading.energyProduced || 0), 0);
      
      // Get credit transactions for this organization
      const creditTransactions = await CreditTransaction.find({
        $or: [
          { receiverOrganization: org._id },
          { senderOrganization: org._id }
        ]
      });
      
      // Calculate total credits earned
      const creditsEarned = creditTransactions
        .filter(tx => tx.receiverOrganization && tx.receiverOrganization.toString() === org._id.toString())
        .reduce((sum, tx) => sum + tx.amount, 0);
      
      return {
        organization: org,
        energyGenerated: parseFloat(energyGenerated.toFixed(2)),
        creditsEarned: parseFloat(creditsEarned.toFixed(2))
      };
    }));
    
    // Sort by specified criteria
    let sortedOrgs;
    if (sortBy === 'credits') {
      sortedOrgs = orgMetrics.sort((a, b) => b.creditsEarned - a.creditsEarned);
    } else {
      // Default to sorting by energy
      sortedOrgs = orgMetrics.sort((a, b) => b.energyGenerated - a.energyGenerated);
    }
    
    // Take top 10
    const topOrgs = sortedOrgs.slice(0, 10);
    
    // Format for leaderboard
    return topOrgs.map((orgMetric, index) => ({
      rank: index + 1,
      organizationId: orgMetric.organization._id,
      organizationName: orgMetric.organization.name,
      organizationType: orgMetric.organization.type,
      energyGenerated: orgMetric.energyGenerated,
      creditsEarned: orgMetric.creditsEarned
    }));
  } catch (error) {
    console.error('Error ranking organizations:', error);
    throw error;
  }
};

// Format tutorial data
const formatTutorialData = () => {
  // Static tutorial data
  const tutorials = [
    {
      id: '1',
      title: 'Getting Started with Solar Monitoring',
      duration: '15 mins',
      category: 'Beginner',
      description: 'Learn the basics of monitoring your solar panel system',
      videoUrl: '/tutorials/getting-started.mp4',
      thumbnail: '/images/tutorial-thumbnails/getting-started.jpg'
    },
    {
      id: '2',
      title: 'Understanding Energy Efficiency Metrics',
      duration: '22 mins',
      category: 'Intermediate',
      description: 'Deep dive into interpreting your system\'s performance data',
      videoUrl: '/tutorials/efficiency-metrics.mp4',
      thumbnail: '/images/tutorial-thumbnails/efficiency-metrics.jpg'
    },
    {
      id: '3',
      title: 'Maximizing Your Solar Investment',
      duration: '18 mins',
      category: 'Advanced',
      description: 'Tips and strategies to optimize your solar energy production',
      videoUrl: '/tutorials/maximizing-investment.mp4',
      thumbnail: '/images/tutorial-thumbnails/maximizing-investment.jpg'
    },
    {
      id: '4',
      title: 'Troubleshooting Common Issues',
      duration: '12 mins',
      category: 'Troubleshooting',
      description: 'How to identify and resolve common solar panel system problems',
      videoUrl: '/tutorials/troubleshooting.mp4',
      thumbnail: '/images/tutorial-thumbnails/troubleshooting.jpg'
    },
    {
      id: '5',
      title: 'Community Sharing Best Practices',
      duration: '20 mins',
      category: 'Community',
      description: 'Learn how to effectively share energy and credits with other community members',
      videoUrl: '/tutorials/sharing-best-practices.mp4',
      thumbnail: '/images/tutorial-thumbnails/sharing-best-practices.jpg'
    }
  ];
  
  return tutorials;
};

module.exports = {
  aggregateCommunityStats,
  rankOrganizations,
  formatTutorialData
};