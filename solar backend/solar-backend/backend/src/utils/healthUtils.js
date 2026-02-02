// Determine panel health status based on metrics
const determinePanelHealth = (installation) => {
  // In a real system, this would use actual sensor data
  // For now, we'll simulate based on installation status and random factors
  
  if (!installation) return 'unknown';
  
  // If installation is inactive or in maintenance, mark as unknown
  if (installation.status === 'inactive' || installation.status === 'maintenance') {
    return 'unknown';
  }
  
  // Randomly determine health status for simulation purposes
  const rand = Math.random();
  if (rand < 0.7) {
    return 'good';
  } else if (rand < 0.9) {
    return 'warning';
  } else {
    return 'critical';
  }
};

// Classify anomaly severity
const classifyAnomalySeverity = (alert) => {
  // If alert already has severity, use it
  if (alert.severity) {
    return alert.severity;
  }
  
  // Otherwise, classify based on alert type or message
  if (alert.type.includes('critical') || alert.message.toLowerCase().includes('critical')) {
    return 'critical';
  } else if (alert.type.includes('warning') || alert.message.toLowerCase().includes('warning')) {
    return 'warning';
  } else {
    return 'info';
  }
};

// Format maintenance request data
const formatMaintenanceRequest = (maintenanceRecord) => {
  return {
    id: maintenanceRecord._id,
    installation: maintenanceRecord.installation,
    scheduledDate: maintenanceRecord.scheduledDate,
    completionDate: maintenanceRecord.completionDate,
    status: maintenanceRecord.status,
    notes: maintenanceRecord.notes,
    createdAt: maintenanceRecord.createdAt,
    updatedAt: maintenanceRecord.updatedAt
  };
};

// Format panel health data for display
const formatPanelHealthData = (installation) => {
  const health = determinePanelHealth(installation);
  
  return {
    id: installation._id,
    name: `Panel ${installation._id.toString().substr(-4)}`,
    status: installation.status,
    health: health,
    capacityKW: installation.capacityKW,
    installationDate: installation.installationDate,
    lastMaintenanceDate: installation.lastMaintenanceDate
  };
};

module.exports = {
  determinePanelHealth,
  classifyAnomalySeverity,
  formatMaintenanceRequest,
  formatPanelHealthData
};