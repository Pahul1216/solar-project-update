const mongoose = require('mongoose');
require('dotenv').config();
const EnergyReading = require('./src/models/EnergyReading');
const SolarPanel = require('./src/models/SolarPanel');

// Connect to MongoDB
const connectDB = async () => {
  try {
    console.log('Connecting to MongoDB...');
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

const checkEnergyData = async () => {
  await connectDB();
  
  try {
    console.log('\n--- Checking Energy Readings ---');
    const count = await EnergyReading.countDocuments();
    console.log(`Found ${count} energy readings.`);
    
    if (count > 0) {
      // Get a few sample readings
      const sampleReadings = await EnergyReading.find({}).limit(5).sort({ timestamp: -1 });
      console.log('\nRecent sample readings:');
      for (const reading of sampleReadings) {
        console.log(`- ID: ${reading._id}`);
        console.log(`  Panel ID: ${reading.panel}`);
        console.log(`  Timestamp: ${reading.timestamp}`);
        console.log(`  Energy Produced: ${reading.energyProduced}`);
        console.log(`  Voltage: ${reading.voltage}`);
        console.log(`  Current: ${reading.current}`);
        console.log(`  Temperature: ${reading.temperature}`);
        console.log(`  Irradiance: ${reading.irradiance}`);
        console.log('');
      }
      
      // Get panel information for context
      console.log('\n--- Solar Panels ---');
      const panels = await SolarPanel.find({});
      panels.forEach(panel => {
        console.log(`- ${panel.name} (${panel.location}) - Capacity: ${panel.capacity} kW`);
      });
    }
    
    console.log('\n--- Done ---');
  } catch (error) {
    console.error('Error checking energy data:', error);
  } finally {
    mongoose.connection.close();
  }
};

checkEnergyData();