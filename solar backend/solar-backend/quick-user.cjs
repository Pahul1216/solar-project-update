const mongoose = require('mongoose');
require('dotenv').config();

async function createQuickUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { 
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });
    console.log('Connected to MongoDB');

    // Create organization first
    const Organization = mongoose.model('Organization', {
      name: String,
      type: String
    });

    let org = await Organization.findOne({ name: 'Test School' });
    if (!org) {
      org = new Organization({
        name: 'Test School',
        type: 'school'
      });
      await org.save();
      console.log('Created organization');
    }

    // Create user
    const User = mongoose.model('User', {
      name: String,
      email: String,
      password: String,
      role: String,
      organization: mongoose.Schema.Types.ObjectId
    });

    let user = await User.findOne({ email: 'test@example.com' });
    if (!user) {
      user = new User({
        name: 'Test User',
        email: 'test@example.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password123
        role: 'school',
        organization: org._id
      });
      await user.save();
      console.log('Created user');
    }

    // Create some device data
    const DeviceData = mongoose.model('DeviceData', {
      deviceId: String,
      firmware: String,
      sensors: {
        voltage_v: Number,
        current_a: Number,
        power_w: Number,
        shunt_mV: Number,
        env: {
          temperature_c: Number,
          humidity_pct: Number
        }
      },
      gps: {
        lat: Number,
        lng: Number,
        hasFix: Boolean
      },
      ts_device: Number,
      localMillis: Number,
      receivedAt: Date
    });

    // Create recent device data
    const now = new Date();
    for (let i = 0; i < 10; i++) {
      const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000)); // Last 10 hours
      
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

    console.log('Created device data');
    console.log('\nLogin with:');
    console.log('Email: test@example.com');
    console.log('Password: password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

createQuickUser();