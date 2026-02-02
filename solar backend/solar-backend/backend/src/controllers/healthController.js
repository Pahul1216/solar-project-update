const Installation = require('../models/Installation');
const Alert = require('../models/Alert');
const MaintenanceRecord = require('../models/MaintenanceRecord');
const { determinePanelHealth, classifyAnomalySeverity, formatMaintenanceRequest } = require('../utils/healthUtils');

// @desc    Get overall system health status
// @route   GET /api/health/status
// @access  Private
const getSystemStatus = async (req, res) => {
  try {
    const orgId = req.user.organization;

    // Get all installations for the organization
    const installations = await Installation.find({ organization: orgId });

    if (installations.length === 0) {
      return res.json({
        totalPanels: 0,
        healthSummary: {
          good: 0,
          warning: 0,
          critical: 0,
          unknown: 0
        },
        overallStatus: 'unknown'
      });
    }

    // Calculate overall system health status
    const healthCounts = {
      good: 0,
      warning: 0,
      critical: 0,
      unknown: 0
    };

    installations.forEach(installation => {
      const health = determinePanelHealth(installation);
      healthCounts[health]++;
    });

    // Determine overall status (worst status among panels)
    let overallStatus = 'good';
    if (healthCounts.critical > 0) {
      overallStatus = 'critical';
    } else if (healthCounts.warning > 0) {
      overallStatus = 'warning';
    } else if (healthCounts.good === 0) {
      overallStatus = 'unknown';
    }

    res.json({
      totalPanels: installations.length,
      healthSummary: healthCounts,
      overallStatus
    });
  } catch (error) {
    console.error('Get system status error:', error);
    res.status(500).json({ message: 'Server error while fetching system status' });
  }
};

// @desc    Get detailed panel health information
// @route   GET /api/health/panels
// @access  Private
const getPanelDetails = async (req, res) => {
  try {
    const orgId = req.user.organization;

    // Get all installations for the organization
    const installations = await Installation.find({ organization: orgId });

    if (installations.length === 0) {
      return res.json([]);
    }

    // Format panel data
    const panelDetails = installations.map(installation => {
      const health = determinePanelHealth(installation);
      
      return {
        id: installation._id,
        name: `Panel ${installation._id.toString().substr(-4)}`,
        status: installation.status,
        health: health,
        capacityKW: installation.capacityKW,
        installationDate: installation.installationDate,
        lastMaintenanceDate: installation.lastMaintenanceDate,
        // In a real system, these would come from sensor data
        voltage: Math.floor(Math.random() * 40) + 200, // Simulated voltage
        current: Math.floor(Math.random() * 10) + 5,   // Simulated current
        temperature: Math.floor(Math.random() * 30) + 20 // Simulated temperature
      };
    });

    res.json(panelDetails);
  } catch (error) {
    console.error('Get panel details error:', error);
    res.status(500).json({ message: 'Server error while fetching panel details' });
  }
};

// @desc    Get recent system anomalies
// @route   GET /api/health/anomalies
// @access  Private
const getAnomalies = async (req, res) => {
  try {
    const orgId = req.user.organization;

    // Query recent alert data for the organization (last 20 alerts)
    const alerts = await Alert.find({ organization: orgId })
      .sort({ createdAt: -1 })
      .limit(20);

    // Filter for anomaly-type alerts and format data
    const anomalies = alerts
      .filter(alert => alert.type.includes('anomaly') || alert.severity === 'warning' || alert.severity === 'critical')
      .map(alert => {
        const severity = classifyAnomalySeverity(alert);
        
        return {
          id: alert._id,
          type: alert.type,
          severity: severity,
          message: alert.message,
          createdAt: alert.createdAt,
          resolvedAt: alert.resolvedAt
        };
      });

    res.json(anomalies);
  } catch (error) {
    console.error('Get anomalies error:', error);
    res.status(500).json({ message: 'Server error while fetching anomalies' });
  }
};

// @desc    Request maintenance for an installation
// @route   POST /api/health/maintenance-request
// @access  Private
const requestMaintenance = async (req, res) => {
  try {
    const orgId = req.user.organization;
    const { installationId, notes } = req.body;

    // Validate request data
    if (!installationId) {
      return res.status(400).json({ message: 'Installation ID is required' });
    }

    // Check if installation belongs to user's organization
    const installation = await Installation.findOne({
      _id: installationId,
      organization: orgId
    });

    if (!installation) {
      return res.status(404).json({ message: 'Installation not found or does not belong to your organization' });
    }

    // Create a new maintenance record
    const maintenanceRecord = new MaintenanceRecord({
      installation: installationId,
      scheduledDate: new Date(),
      status: 'scheduled',
      notes: notes || 'Maintenance requested by user'
    });

    await maintenanceRecord.save();

    // Update installation's last maintenance date
    installation.lastMaintenanceDate = new Date();
    await installation.save();

    // Format and return the created maintenance record
    const formattedRecord = formatMaintenanceRequest(maintenanceRecord);
    
    res.status(201).json(formattedRecord);
  } catch (error) {
    console.error('Request maintenance error:', error);
    res.status(500).json({ message: 'Server error while requesting maintenance' });
  }
};

module.exports = {
  getSystemStatus,
  getPanelDetails,
  getAnomalies,
  requestMaintenance
};