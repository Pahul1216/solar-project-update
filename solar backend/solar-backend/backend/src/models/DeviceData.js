const mongoose = require('mongoose');

const deviceDataSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, index: true },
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
  receivedAt: { type: Date, default: Date.now }
}, { strict: false });

// Create index for efficient querying
deviceDataSchema.index({ deviceId: 1, receivedAt: -1 });

module.exports = mongoose.model('DeviceData', deviceDataSchema);