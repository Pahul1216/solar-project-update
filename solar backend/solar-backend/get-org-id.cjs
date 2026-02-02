const mongoose = require('mongoose');
require('dotenv').config();

async function getOrgId() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const Organization = mongoose.model('Organization', {
      name: String,
      type: String
    });

    const org = await Organization.findOne({ name: 'Test School' });
    if (org) {
      console.log('Organization ID:', org._id.toString());
    } else {
      console.log('No organization found');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

getOrgId();