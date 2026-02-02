const mongoose = require('mongoose');
require('dotenv').config();

async function addCurrentData() {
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

    // Add current data as if it's daytime (simulate 2 PM)
    const now = new Date();
    const simulatedTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 14, 0, 0); // 2 PM today
    
    // Add recent readings for the last hour (simulate active system)
    for (let i = 0; i < 12; i++) { // 12 readings in last hour (every 5 minutes)
      const timestamp = new Date(simulatedTime.getTime() - (i * 5 * 60 * 1000)); // Every 5 minutes
      
      // Generate realistic peak daytime power (around 2 PM)
      const basePower = 4500; // 4.5kW base power at 2 PM
      const variation = (Math.random() - 0.5) * 500; // ±250W variation
      const actualPower = basePower + variation;
      
      const voltage = 48 + (Math.random() * 2 - 1); // 47-49V
      const current = actualPower / voltage;
      
      const deviceData = new DeviceData({
        deviceId: 'ESP32_SOLAR_001',
        firmware: '1.0.0',
        sensors: {
          voltage_v: parseFloat(voltage.toFixed(2)),
          current_a: parseFloat(current.toFixed(2)),
          power_w: parseFloat(actualPower.toFixed(1)),
          shunt_mV: parseFloat((current * 75).toFixed(2)),
          env: {
            temperature_c: 32 + (Math.random() * 3 - 1.5), // 30.5-33.5°C (hot afternoon)
            humidity_pct: 45 + (Math.random() * 10 - 5) // 40-50% (dry afternoon)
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
    
    // Add one very recent reading (simulate real-time)
    const recentTime = new Date(now.getTime() - 30000); // 30 seconds ago
    const recentPower = 4200 + (Math.random() * 400 - 200); // 4.0-4.4kW
    const recentVoltage = 48.2;
    const recentCurrent = recentPower / recentVoltage;
    
    const recentData = new DeviceData({
      deviceId: 'ESP32_SOLAR_001',
      firmware: '1.0.0',
      sensors: {
        voltage_v: parseFloat(recentVoltage.toFixed(2)),
        current_a: parseFloat(recentCurrent.toFixed(2)),
        power_w: parseFloat(recentPower.toFixed(1)),
        shunt_mV: parseFloat((recentCurrent * 75).toFixed(2)),
        env: {
          temperature_c: 32.5,
          humidity_pct: 47
        }
      },
      gps: {
        lat: -1.2921,
        lng: 36.8219,
        hasFix: true
      },
      ts_device: recentTime.getTime(),
      localMillis: Date.now(),
      receivedAt: recentTime
    });
    
    await recentData.save();
    
    console.log('Added current daytime simulation data');
    console.log(`Recent power: ${recentPower.toFixed(1)}W`);
    console.log(`Efficiency should be: ${((recentPower / 5000) * 100).toFixed(1)}%`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

addCurrentData();