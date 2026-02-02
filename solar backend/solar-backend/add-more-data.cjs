const mongoose = require('mongoose');
require('dotenv').config();

async function addMoreData() {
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

    // Add data for the last 24 hours with more frequent readings
    const now = new Date();
    let count = 0;
    
    for (let i = 0; i < 24; i++) {
      for (let minute = 0; minute < 60; minute += 15) { // Every 15 minutes
        const timestamp = new Date(now.getTime() - (i * 60 * 60 * 1000) - (minute * 60 * 1000));
        const hour = timestamp.getHours();
        
        let voltage = 12;
        let current = 0;
        let power = 0;
        
        // Generate realistic solar data based on time of day
        if (hour >= 6 && hour <= 18) {
          const peakFactor = Math.sin((hour - 6) * Math.PI / 12);
          voltage = 12 + (Math.random() * 3); // 12-15V
          current = Math.random() * 4 * peakFactor; // 0-4A based on sunlight
          power = voltage * current;
        }

        const deviceData = new DeviceData({
          deviceId: 'ESP32_SOLAR_001',
          firmware: '1.0.0',
          sensors: {
            voltage_v: parseFloat(voltage.toFixed(2)),
            current_a: parseFloat(current.toFixed(2)),
            power_w: parseFloat(power.toFixed(2)),
            shunt_mV: parseFloat((current * 75).toFixed(2)),
            env: {
              temperature_c: 25 + (Math.random() * 10 - 5), // 20-30°C
              humidity_pct: 50 + (Math.random() * 20 - 10) // 40-60%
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
    
    console.log(`Added ${count} device data records for the last 24 hours`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

addMoreData();