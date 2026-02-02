const mongoose = require('mongoose');

const energyReadingSchema = new mongoose.Schema({
  panel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SolarPanel',
    required: true
  },
  timestamp: {
    type: Date,
    required: true
  },
  energyProduced: {
    type: Number,
    required: true,
    min: 0
  },
  voltage: {
    type: Number,
    required: true,
    min: 0
  },
  current: {
    type: Number,
    required: true,
    min: 0
  },
  temperature: {
    type: Number,
    required: true
  },
  irradiance: {
    type: Number,
    required: true,
    min: 0
  }
}, {
  timestamps: true
});

// Indexes for frequently queried fields
energyReadingSchema.index({ panel: 1 });
energyReadingSchema.index({ timestamp: -1 });
energyReadingSchema.index({ timestamp: 1, panel: 1 });

module.exports = mongoose.model('EnergyReading', energyReadingSchema);