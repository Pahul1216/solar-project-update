const mongoose = require('mongoose');
require('dotenv').config();

async function createCommunityUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { 
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log('Connected to MongoDB');

    // Create user
    const User = mongoose.model('User', {
      name: String,
      email: String,
      password: String,
      role: String
    });

    // Delete existing user if it exists
    await User.deleteOne({ email: 'community@powertrack.com' });
    
    // Create new user with proper bcrypt hash
    const user = new User({
      name: 'Community Leader',
      email: 'community@powertrack.com',
      password: '$2b$10$k9qIrIu89T8hQsZd9DsYVO3FOjOAtOL8r6bTCG.VrhjGqD2wyuK36', // bcrypt hash of 'password123'
      role: 'community'
    });
    
    await user.save();
    console.log('Created community leader user with proper password hash');

    console.log('\nLogin with:');
    console.log('Email: community@powertrack.com');
    console.log('Password: password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createCommunityUser();