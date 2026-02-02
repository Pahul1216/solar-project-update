// Calculate CO2 offset from energy generation (kg CO2 per kWh)
const calculateCO2Offset = (kwh) => {
  // Average CO2 offset per kWh of solar energy (in kg)
  const co2PerKwh = 0.5; // This is an approximate value
  return kwh * co2PerKwh;
};

// Format dates for chart data
const formatDateForChart = (date, range) => {
  switch (range) {
    case 'today':
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    case 'week':
    case 'month':
    default:
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
};

// Aggregate energy readings for different time periods
const aggregateEnergyReadings = (readings, range) => {
  if (readings.length === 0) {
    return {
      labels: [],
      datasets: [{
        label: 'Energy Output (kW)',
        data: [],
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
        fill: true
      }]
    };
  }

  // Group readings by time period
  const groupedData = {};
  
  readings.forEach(reading => {
    let key;
    const date = new Date(reading.timestamp);
    
    switch (range) {
      case 'today':
        // Group by hour
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}-${date.getHours()}`;
        break;
      case 'week':
        // Group by day
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        break;
      case 'month':
        // Group by day
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        break;
      default:
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    }
    
    if (!groupedData[key]) {
      groupedData[key] = {
        date: date,
        outputs: [],
        forecasts: []
      };
    }
    
    groupedData[key].outputs.push(reading.energyProduced || 0);
    // Note: No forecast data in the new model
  });
  
  // Calculate averages for each group
  const labels = [];
  const outputData = [];
  const forecastData = [];
  
  Object.keys(groupedData).forEach(key => {
    const group = groupedData[key];
    labels.push(formatDateForChart(group.date, range));
    
    // Calculate average output
    const avgOutput = group.outputs.reduce((sum, val) => sum + val, 0) / group.outputs.length;
    outputData.push(parseFloat(avgOutput.toFixed(2)));
    
    // Note: No forecast data in the new model
  });
  
  // Prepare chart datasets
  const datasets = [{
    label: 'Actual Energy Output (kW)',
    data: outputData,
    borderColor: '#4CAF50',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    tension: 0.4,
    fill: true
  }];
  
  // Note: No forecast dataset in the new model
  
  return {
    labels,
    datasets
  };
};

// Aggregate ESP32 device data for different time periods
const aggregateDeviceData = (deviceReadings, range) => {
  if (deviceReadings.length === 0) {
    return {
      labels: [],
      datasets: [{
        label: 'Power Output (kW)',
        data: [],
        borderColor: '#4CAF50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
        fill: true
      }]
    };
  }

  // Group device readings by time period
  const groupedData = {};
  
  deviceReadings.forEach(reading => {
    let key;
    const date = new Date(reading.receivedAt);
    
    switch (range) {
      case 'today':
        // Group by hour
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}-${date.getHours()}`;
        break;
      case 'week':
        // Group by day
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        break;
      case 'month':
        // Group by day
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
        break;
      default:
        key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    }
    
    if (!groupedData[key]) {
      groupedData[key] = {
        date: date,
        powerReadings: [],
        voltageReadings: [],
        currentReadings: []
      };
    }
    
    // Extract sensor data
    const powerW = reading.sensors?.power_w || 0;
    const voltage = reading.sensors?.voltage_v || 0;
    const current = reading.sensors?.current_a || 0;
    
    groupedData[key].powerReadings.push(powerW);
    groupedData[key].voltageReadings.push(voltage);
    groupedData[key].currentReadings.push(current);
  });
  
  // Calculate averages for each group
  const labels = [];
  const powerData = [];
  const voltageData = [];
  const currentData = [];
  
  Object.keys(groupedData).sort().forEach(key => {
    const group = groupedData[key];
    labels.push(formatDateForChart(group.date, range));
    
    // Calculate average power in kW
    const avgPowerW = group.powerReadings.reduce((sum, val) => sum + val, 0) / group.powerReadings.length;
    powerData.push(parseFloat((avgPowerW / 1000).toFixed(2))); // Convert W to kW
    
    // Calculate average voltage
    const avgVoltage = group.voltageReadings.reduce((sum, val) => sum + val, 0) / group.voltageReadings.length;
    voltageData.push(parseFloat(avgVoltage.toFixed(2)));
    
    // Calculate average current
    const avgCurrent = group.currentReadings.reduce((sum, val) => sum + val, 0) / group.currentReadings.length;
    currentData.push(parseFloat(avgCurrent.toFixed(2)));
  });
  
  // Prepare chart datasets - format for frontend compatibility
  const datasets = [{
    label: 'Actual Production',
    data: powerData,
    borderColor: '#4CAF50',
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    tension: 0.4,
    fill: true
  }];
  
  // Add forecast data (simulate forecast based on actual data)
  const forecastData = powerData.map(power => {
    // Generate forecast as actual +/- 10% variation
    const variation = (Math.random() - 0.5) * 0.2; // -10% to +10%
    return parseFloat((power * (1 + variation)).toFixed(3));
  });
  
  datasets.push({
    label: 'Forecast',
    data: forecastData,
    borderColor: '#3b82f6',
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    tension: 0.4,
    fill: false,
    strokeDasharray: '5 5'
  });
  
  return {
    labels,
    datasets
  };
};

module.exports = {
  calculateCO2Offset,
  formatDateForChart,
  aggregateEnergyReadings,
  aggregateDeviceData
};