const mongoose = require('mongoose');
require('dotenv').config();

async function addWeekData() {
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

    // Add data for the past 7 days
    const now = new Date();
    let count = 0;
    
    for (let day = 1; day < 7; day++) { // Skip today (day 0) as we already have data
      for (let hour = 6; hour <= 18; hour++) { // Only daylight hours
        for (let minute = 0; minute < 60; minute += 30) { // Every 30 minutes
          const timestamp = new Date(now.getTime() - (day * 24 * 60 * 60 * 1000) + (hour * 60 * 60 * 1000) + (minute * 60 * 1000));
          
          // Generate realistic solar data
          const peakFactor = Math.sin((hour - 6) * Math.PI / 12);
          const weatherFactor = 0.7 + (Math.random() * 0.6); // Weather variation 70-130%
          
          const voltage = 12 + (Math.random() * 3); // 12-15V
          const current = Math.random() * 4 * peakFactor * weatherFactor; // 0-4A with weather
          const power = voltage * current;

          const deviceData = new DeviceData({
            deviceId: 'ESP32_SOLAR_001',
            firmware: '1.0.0',
            sensors: {
              voltage_v: parseFloat(voltage.toFixed(2)),
              current_a: parseFloat(current.toFixed(2)),
              power_w: parseFloat(power.toFixed(2)),
              shunt_mV: parseFloat((current * 75).toFixed(2)),
              env: {
                temperature_c: 25 + (Math.random() * 10 - 5),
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
    
    console.log(`Added ${count} device data records for the past week`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

addWeekData();