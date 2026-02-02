const mongoose = require('mongoose');

const solarPanelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  capacity: {
    type: Number,
    required: true,
    min: 0
  },
  installationDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance'],
    default: 'active'
  },
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  }
}, {
  timestamps: true
});

// Indexes for frequently queried fields
solarPanelSchema.index({ organization: 1 });
solarPanelSchema.index({ installationDate: -1 });

module.exports = mongoose.model('SolarPanel', solarPanelSchema);