const mongoose = require('mongoose');
require('dotenv').config();
const User = require('./src/models/User');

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

const checkUsers = async () => {
  await connectDB();
  
  try {
    console.log('\n--- Checking Users ---');
    const users = await User.find({});
    console.log(`Found ${users.length} users:`);
    users.forEach(user => {
      console.log(`- ID: ${user._id}`);
      console.log(`  Name: ${user.name} (${user.email})`);
      console.log(`  Role: ${user.role}`);
      console.log(`  Organization: ${user.organization || 'None'}`);
      console.log('');
    });
    
    console.log('\n--- Done ---');
  } catch (error) {
    console.error('Error checking users:', error);
  } finally {
    mongoose.connection.close();
  }
};

checkUsers();