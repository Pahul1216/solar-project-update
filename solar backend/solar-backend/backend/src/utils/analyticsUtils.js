// Calculate forecast accuracy percentages
const calculateForecastAccuracy = (readings) => {
  if (readings.length === 0) return 0;

  let totalAccuracy = 0;
  let validReadings = 0;

  readings.forEach(reading => {
    if (reading.forecastOutputKW !== undefined && reading.energyProduced !== undefined) {
      const difference = Math.abs(reading.forecastOutputKW - reading.energyProduced);
      const accuracy = reading.forecastOutputKW > 0 ? 
        ((reading.forecastOutputKW - difference) / reading.forecastOutputKW) * 100 : 
        100;
      
      // Ensure accuracy doesn't go negative
      totalAccuracy += Math.max(0, accuracy);
      validReadings++;
    }
  });

  return validReadings > 0 ? totalAccuracy / validReadings : 0;
};

// Aggregate monthly energy data
const aggregateMonthlyEnergyData = (readings) => {
  if (readings.length === 0) return [];

  // Group readings by month
  const monthlyData = {};

  readings.forEach(reading => {
    const date = new Date(reading.timestamp);
    const monthKey = `${date.getFullYear()}-${date.getMonth()}`;

    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
        yield: 0,
        count: 0
      };
    }

    monthlyData[monthKey].yield += reading.energyProduced || 0;
    monthlyData[monthKey].count++;
  });

  // Convert to array and sort by date
  return Object.values(monthlyData)
    .map(item => ({
      month: item.month,
      yield: parseFloat(item.yield.toFixed(2))
    }))
    .sort((a, b) => {
      const [aMonth, aYear] = a.month.split(' ');
      const [bMonth, bYear] = b.month.split(' ');
      
      if (aYear !== bYear) return aYear.localeCompare(bYear);
      return new Date(`${aMonth} 1, 2020`).getMonth() - new Date(`${bMonth} 1, 2020`).getMonth();
    });
};

// Compute panel efficiency metrics
const computePanelEfficiency = (readings, capacity) => {
  if (readings.length === 0 || !capacity) return 0;

  // Calculate average output
  const totalOutput = readings.reduce((sum, reading) => sum + (reading.energyProduced || 0), 0);
  const avgOutput = totalOutput / readings.length;

  // Efficiency as percentage of capacity
  const efficiency = (avgOutput / capacity) * 100;

  // Cap efficiency at 100%
  return Math.min(100, Math.max(0, efficiency));
};

// Format data for different chart types
const formatChartData = (readings, range) => {
  if (readings.length === 0) {
    return [];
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
        actualOutputs: [],
        forecastOutputs: []
      };
    }

    groupedData[key].actualOutputs.push(reading.energyProduced || 0);
    if (reading.forecastOutputKW !== undefined) {
      groupedData[key].forecastOutputs.push(reading.forecastOutputKW);
    }
  });

  // Calculate averages for each group
  const chartData = [];

  Object.keys(groupedData).forEach(key => {
    const group = groupedData[key];
    
    // Calculate average actual output
    const avgActual = group.actualOutputs.reduce((sum, val) => sum + val, 0) / group.actualOutputs.length;
    
    // Calculate average forecast output if available
    let avgForecast = 0;
    if (group.forecastOutputs.length > 0) {
      avgForecast = group.forecastOutputs.reduce((sum, val) => sum + val, 0) / group.forecastOutputs.length;
    }

    chartData.push({
      date: group.date,
      timeLabel: formatDateForChart(group.date, range),
      actual: parseFloat(avgActual.toFixed(2)),
      forecast: parseFloat(avgForecast.toFixed(2))
    });
  });

  // Sort by date
  return chartData.sort((a, b) => a.date - b.date);
};

// Format dates for chart labels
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

module.exports = {
  calculateForecastAccuracy,
  aggregateMonthlyEnergyData,
  computePanelEfficiency,
  formatChartData,
  formatDateForChart
};