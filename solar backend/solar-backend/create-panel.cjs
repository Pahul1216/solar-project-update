const mongoose = require('mongoose');
require('dotenv').config();

async function createPanel() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
    const SolarPanel = mongoose.model('SolarPanel', {
      name: String,
      location: String,
      capacity: Number,
      installationDate: Date,
      organization: mongoose.Schema.Types.ObjectId,
      status: String
    });

    const panel = new SolarPanel({
      name: 'Test Solar Panel',
      location: 'School Roof',
      capacity: 5, // 5kW
      installationDate: new Date(),
      organization: '693ec3e90ffb7a938762caec',
      status: 'active'
    });
    
    await panel.save();
    console.log('Created solar panel:', panel._id.toString());
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createPanel();