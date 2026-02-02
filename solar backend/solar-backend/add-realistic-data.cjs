const mongoose = require('mongoose');
require('dotenv').config();

async function addRealisticData() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    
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

    // Clear existing data first
    await DeviceData.deleteMany({});
    console.log('Cleared existing device data');

    // Add realistic data for today with proper solar curve
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let count = 0;
    
    // Generate data for every 15 minutes from 6 AM to 6 PM today
    for (let hour = 6; hour <= 18; hour++) {
      for (let minute = 0; minute < 60; minute += 15) {
        const timestamp = new Date(todayStart.getTime() + (hour * 60 * 60 * 1000) + (minute * 60 * 1000));
        
        // Skip future times
        if (timestamp > now) continue;
        
        // Generate realistic solar curve
        const solarCurve = Math.sin((hour - 6) * Math.PI / 12);
        const weatherFactor = 0.8 + (Math.random() * 0.4); // 80-120% weather variation
        const cloudFactor = Math.random() > 0.3 ? 1 : 0.3; // 30% chance of clouds
        
        // Calculate realistic power values for a 5kW system
        const maxPower = 5000; // 5kW system
        const basePower = maxPower * solarCurve * weatherFactor * cloudFactor;
        const actualPower = Math.max(0, basePower + (Math.random() * 200 - 100)); // Add some noise
        
        // Calculate voltage and current from power
        const voltage = 48 + (Math.random() * 4 - 2); // 46-50V DC system
        const current = actualPower > 0 ? actualPower / voltage : 0;
        
        const deviceData = new DeviceData({
          deviceId: 'ESP32_SOLAR_001',
          firmware: '1.0.0',
          sensors: {
            voltage_v: parseFloat(voltage.toFixed(2)),
            current_a: parseFloat(current.toFixed(2)),
            power_w: parseFloat(actualPower.toFixed(1)),
            shunt_mV: parseFloat((current * 75).toFixed(2)),
            env: {
              temperature_c: 25 + (hour - 12) * 2 + (Math.random() * 4 - 2), // Temperature varies with time
              humidity_pct: 50 + (Math.random() * 20 - 10)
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
        count++;
      }
    }
    
    // Add some data for the past few days as well
    for (let day = 1; day <= 3; day++) {
      const dayStart = new Date(todayStart.getTime() - (day * 24 * 60 * 60 * 1000));
      
      for (let hour = 6; hour <= 18; hour++) {
        for (let minute = 0; minute < 60; minute += 30) { // Every 30 minutes for past days
          const timestamp = new Date(dayStart.getTime() + (hour * 60 * 60 * 1000) + (minute * 60 * 1000));
          
          const solarCurve = Math.sin((hour - 6) * Math.PI / 12);
          const weatherFactor = 0.7 + (Math.random() * 0.6);
          
          const maxPower = 5000;
          const basePower = maxPower * solarCurve * weatherFactor;
          const actualPower = Math.max(0, basePower + (Math.random() * 300 - 150));
          
          const voltage = 48 + (Math.random() * 4 - 2);
          const current = actualPower > 0 ? actualPower / voltage : 0;
          
          const deviceData = new DeviceData({
            deviceId: 'ESP32_SOLAR_001',
            firmware: '1.0.0',
            sensors: {
              voltage_v: parseFloat(voltage.toFixed(2)),
              current_a: parseFloat(current.toFixed(2)),
              power_w: parseFloat(actualPower.toFixed(1)),
              shunt_mV: parseFloat((current * 75).toFixed(2)),
              env: {
                temperature_c: 25 + (Math.random() * 8 - 4),
                humidity_pct: 50 + (Math.random() * 20 - 10)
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
          count++;
        }
      }
    }
    
    console.log(`Added ${count} realistic ESP32 device data records`);
    console.log('Data includes proper solar curves with realistic power values up to 5kW');
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

addRealisticData();