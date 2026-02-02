const mongoose = require('mongoose');
require('dotenv').config();
const Organization = require('./src/models/Organization');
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

const debugCommunity = async () => {
  await connectDB();
  
  try {
    console.log('\n--- Debugging Community Stats ---');
    
    // Test government user query
    console.log('\nGovernment user query:');
    const allOrganizations = await Organization.find({});
    console.log(`All organizations: ${allOrganizations.length}`);
    allOrganizations.forEach(org => {
      console.log(`  - ${org.name} (${org.type})`);
    });
    
    const allPanels = await SolarPanel.find({});
    console.log(`All panels: ${allPanels.length}`);
    
    // Test school user query
    console.log('\nSchool user query:');
    const schoolOrgId = '69356220388d46fdb2dc6775'; // Green Valley School org ID
    const schoolOrganization = await Organization.findById(schoolOrgId);
    console.log(`School organization: ${schoolOrganization ? schoolOrganization.name : 'Not found'}`);
    
    const schoolPanels = await SolarPanel.find({ organization: schoolOrgId });
    console.log(`School panels: ${schoolPanels.length}`);
    
    console.log('\n--- Done ---');
  } catch (error) {
    console.error('Error debugging community:', error);
  } finally {
    mongoose.connection.close();
  }
};

debugCommunity();