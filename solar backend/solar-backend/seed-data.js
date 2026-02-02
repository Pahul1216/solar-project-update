import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './backend/src/models/User.js';
import Organization from './backend/src/models/Organization.js';
import SolarPanel from './backend/src/models/SolarPanel.js';
import DeviceData from './backend/src/models/DeviceData.js';
import Alert from './backend/src/models/Alert.js';

dotenv.config();

// Connect to MongoDB
// Use the same MONGO_URI as the backend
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
    name: 'Tech Solutions Inc',
    type: 'sme'
  },
  {
    name: 'Ministry of Energy',
    type: 'government'
  }
];

const users = [
  {
    name: 'Gov Official',
    email: 'gov@powertrack.com',
    password: 'govpassword123',
    role: 'government'
  },
  {
    name: 'Tech Worker',
    email: 'tech@powertrack.com',
    password: 'techpassword123',
    role: 'technician'
  },
  {
    name: 'School Admin',
    email: 'school@powertrack.com',
    password: 'schoolpassword123',
    role: 'school'
  }
];

const panels = [
  {
    name: 'Main Roof Panels',
    location: 'Building A Roof',
    capacity: 300,
    installationDate: new Date('2023-01-15')
  },
  {
    name: 'Parking Lot Canopy',
    location: 'Parking Lot',
    capacity: 150,
    installationDate: new Date('2023-03-22')
  },
  {
    name: 'Science Block Array',
    location: 'Science Block',
    capacity: 200,
    installationDate: new Date('2023-05-10')
  }
];

async function seedDatabase() {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Organization.deleteMany({});
    await SolarPanel.deleteMany({});
    await DeviceData.deleteMany({});
    await Alert.deleteMany({});
    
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
    const createdUsers = [];
    for (let i = 0; i < users.length; i++) {
      const userData = users[i];
      // Associate users with correct organizations
      let organizationId = null;
      if (userData.role === 'school') {
        const schoolOrg = createdOrganizations.find(org => org.type === 'school');
        organizationId = schoolOrg ? schoolOrg._id : null;
      } else if (userData.role === 'sme') {
        const smeOrg = createdOrganizations.find(org => org.type === 'sme');
        organizationId = smeOrg ? smeOrg._id : null;
      }
      
      const user = new User({
        ...userData,
        organization: organizationId
      });
      await user.save();
      createdUsers.push(user);
      console.log(`Created user: ${user.name} (${user.role})`);
    }
    
    // Create panels for the school organization
    const schoolOrg = createdOrganizations.find(org => org.type === 'school');
    const createdPanels = [];
    
    for (const panelData of panels) {
      const panel = new SolarPanel({
        ...panelData,
        organization: schoolOrg._id
      });
      await panel.save();
      createdPanels.push(panel);
      console.log(`Created panel: ${panel.name}`);
    }
    
    // Create sample device data for the past 7 days (ESP32 sensor data)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    for (let i = 0; i < 7; i++) {
      for (let hour = 0; hour < 24; hour++) {
        for (let minute = 0; minute < 60; minute += 15) { // Every 15 minutes
          const date = new Date(sevenDaysAgo);
          date.setDate(date.getDate() + i);
          date.setHours(hour, minute, 0, 0);
          
          // Generate realistic solar data based on time of day
          let voltage = 12; // Base voltage
          let current = 0;
          let power = 0;
          
          // Solar panels produce energy mostly during daylight hours
          if (hour >= 6 && hour <= 18) {
            // Peak production around noon
            const peakFactor = Math.sin((hour - 6) * Math.PI / 12);
            voltage = 12 + (Math.random() * 2); // 12-14V
            current = Math.random() * 5 * peakFactor; // 0-5A based on sunlight
            power = voltage * current;
          }
          
          const deviceData = new DeviceData({
            deviceId: `ESP32_SOLAR_001`,
            firmware: '1.0.0',
            sensors: {
              voltage_v: parseFloat(voltage.toFixed(2)),
              current_a: parseFloat(current.toFixed(2)),
              power_w: parseFloat(power.toFixed(2)),
              shunt_mV: parseFloat((current * 75).toFixed(2)), // Shunt voltage
              env: {
                temperature_c: 25 + (Math.random() * 10 - 5), // 20-30°C
                humidity_pct: 50 + (Math.random() * 20 - 10) // 40-60%
              }
            },
            gps: {
              lat: -1.2921, // Nairobi coordinates
              lng: 36.8219,
              hasFix: true
            },
            ts_device: date.getTime(),
            localMillis: Date.now(),
            receivedAt: date
          });
          
          await deviceData.save();
        }
      }
    }
    
    console.log('Created sample ESP32 device data');
    
    // Create sample alerts
    const alertTypes = ['low_production', 'high_temperature', 'maintenance_required', 'offline'];
    const severities = ['low', 'medium', 'high', 'critical'];
    
    for (let i = 0; i < 5; i++) {
      const panel = createdPanels[Math.floor(Math.random() * createdPanels.length)];
      const alert = new Alert({
        panel: panel._id,
        type: alertTypes[Math.floor(Math.random() * alertTypes.length)],
        severity: severities[Math.floor(Math.random() * severities.length)],
        message: `Sample alert ${i + 1} for ${panel.name}`,
        organization: schoolOrg._id
      });
      
      await alert.save();
    }
    
    console.log('Created sample alerts');
    
    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();