const mongoose = require('mongoose');
require('dotenv').config();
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

const checkPanelOrgs = async () => {
  await connectDB();
  
  try {
    console.log('\n--- Checking Panel Organizations ---');
    
    const panels = await SolarPanel.find({});
    console.log(`Found ${panels.length} panels:`);
    panels.forEach(panel => {
      console.log(`- ${panel.name} (${panel.location})`);
      console.log(`  Organization: ${panel.organization}`);
      console.log(`  Capacity: ${panel.capacity} kW`);
      console.log('');
    });
    
    console.log('\n--- Done ---');
  } catch (error) {
    console.error('Error checking panel organizations:', error);
  } finally {
    mongoose.connection.close();
  }
};

checkPanelOrgs();