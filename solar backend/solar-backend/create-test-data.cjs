const mongoose = require('mongoose');
require('dotenv').config();

// Import models
const User = require('./backend/src/models/User');
const Organization = require('./backend/src/models/Organization');
const SolarPanel = require('./backend/src/models/SolarPanel');
const DeviceData = require('./backend/src/models/DeviceData');

async function createTestData() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Create a test organization
    const org = new Organization({
      name: 'Test School',
      type: 'school'
    });
    await org.save();
    console.log('Created organization:', org.name);

    // Create a test user
    const user = new User({
      name: 'Test User',
      email: 'test@example.com',
      password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123
      role: 'school',
      organization: org._id
    });
    await user.save();
    console.log('Created user:', user.email);

    // Create a test solar panel
    const panel = new SolarPanel({
      name: 'Test Panel',
      location: 'Roof',
      capacity: 5, // 5kW
      installationDate: new Date(),
      organization: org._id,
      status: 'active'
    });
    await panel.save();
    console.log('Created solar panel:', panel.name);

    // Create some test device data
    const now = new Date();
    for (let i = 0; i < 24; i++) {
      const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000)); // Last 24 hours
      
      // Generate realistic solar data
      const hour = timestamp.getHours();
      let voltage = 12;
      let current = 0;
      let power = 0;
      
      if (hour >= 6 && hour <= 18) {
        const peakFactor = Math.sin((hour - 6) * Math.PI / 12);
        voltage = 12 + (Math.random() * 2);
        current = Math.random() * 3 * peakFactor;
        power = voltage * current;
      }

      const deviceData = new DeviceData({
        deviceId: 'ESP32_TEST_001',
        firmware: '1.0.0',
        sensors: {
          voltage_v: parseFloat(voltage.toFixed(2)),
          current_a: parseFloat(current.toFixed(2)),
          power_w: parseFloat(power.toFixed(2)),
          shunt_mV: parseFloat((current * 75).toFixed(2)),
          env: {
            temperature_c: 25 + (Math.random() * 5),
            humidity_pct: 50 + (Math.random() * 10)
          }
        },
        gps: {
          lat: -1.2921,
          lng: 36.8219,
          hasFix: true
        },
        ts_device: timestamp.getTime(),
        localMillis: Date.now(),
        receivedAt: timestamp
      });
      
      await deviceData.save();
    }
    
    console.log('Created 24 hours of test device data');
    console.log('Test data creation completed!');
    
    // Print login credentials
    console.log('\n=== LOGIN CREDENTIALS ===');
    console.log('Email: test@example.com');
    console.log('Password: password123');
    console.log('========================\n');
    
    process.exit(0);
  } catch (error) {
    console.error('Error creating test data:', error);
    process.exit(1);
  }
}

createTestData();