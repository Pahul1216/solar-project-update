const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('./backend/src/models/User');
const Organization = require('./backend/src/models/Organization');

// Connect to MongoDB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/powertrack';
console.log('Connecting to MongoDB with URI:', MONGO_URI);

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Sample data
const organizations = [
  {
    name: 'Green Valley School',
    type: 'school'
  },
  {
    name: 'Ministry of Energy',
    type: 'government'
  }
];

const users = [
  {
    name: 'School Admin',
    email: 'school@test.com',
    password: 'password123',
    role: 'school'
  },
  {
    name: 'Gov Official',
    email: 'gov@test.com',
    password: 'password123',
    role: 'government'
  },
  {
    name: 'Tech Worker',
    email: 'tech@test.com',
    password: 'password123',
    role: 'technician'
  }
];

async function seedDatabase() {
  try {
    console.log('Starting database seeding...');
    
    // Clear existing data
    await User.deleteMany({});
    await Organization.deleteMany({});
    
    console.log('Cleared existing data');
    
    // Create organizations
    const createdOrganizations = [];
    for (const orgData of organizations) {
      const org = new Organization(orgData);
      await org.save();
      createdOrganizations.push(org);
      console.log(`Created organization: ${org.name}`);
    }
    
    // Create users
    for (let i = 0; i < users.length; i++) {
      const userData = users[i];
      // Associate users with correct organizations
      let organizationId = null;
      if (userData.role === 'school') {
        const schoolOrg = createdOrganizations.find(org => org.type === 'school');
        organizationId = schoolOrg ? schoolOrg._id : null;
      } else if (userData.role === 'government') {
        const govOrg = createdOrganizations.find(org => org.type === 'government');
        organizationId = govOrg ? govOrg._id : null;
      }
      
      const user = new User({
        ...userData,
        organization: organizationId
      });
      await user.save();
      console.log(`Created user: ${user.name} (${user.role})`);
    }
    
    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

// Wait a bit for the connection to establish
setTimeout(seedDatabase, 2000);