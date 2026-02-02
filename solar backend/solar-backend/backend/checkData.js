const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./src/models/User');
const Organization = require('./src/models/Organization');
const SolarPanel = require('./src/models/SolarPanel');
const EnergyReading = require('./src/models/EnergyReading');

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

const checkData = async () => {
  await connectDB();
  
  try {
    console.log('\n--- Checking Organizations ---');
    const organizations = await Organization.find({});
    console.log(`Found ${organizations.length} organizations:`);
    organizations.forEach(org => {
      console.log(`- ${org.name} (${org.type})`);
    });
    
    console.log('\n--- Checking Users ---');
    const users = await User.find({}).populate('organization');
    console.log(`Found ${users.length} users:`);
    users.forEach(user => {
      console.log(`- ${user.name} (${user.email}) - Role: ${user.role}${user.organization ? ` - Org: ${user.organization.name}` : ''}`);
    });
    
    console.log('\n--- Checking Solar Panels ---');
    const panels = await SolarPanel.find({});
    console.log(`Found ${panels.length} solar panels:`);
    panels.forEach(panel => {
      console.log(`- ${panel.name} (${panel.location}) - Capacity: ${panel.capacity} kW`);
    });
    
    console.log('\n--- Checking Energy Readings ---');
    const readings = await EnergyReading.find({}).limit(5);
    console.log(`Found ${await EnergyReading.countDocuments()} energy readings.`);
    console.log('Sample readings:');
    readings.forEach(reading => {
      console.log(`- Panel: ${reading.panel} | Time: ${reading.timestamp} | Produced: ${reading.energyProduced} kWh`);
    });
    
    console.log('\n--- Done ---');
  } catch (error) {
    console.error('Error checking data:', error);
  } finally {
    mongoose.connection.close();
  }
};

checkData();