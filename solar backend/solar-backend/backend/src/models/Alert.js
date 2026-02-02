const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  panel: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'SolarPanel'
  },
  type: {
    type: String,
    required: true,
    trim: true
  },
  severity: {
    type: String,
    enum: ['info', 'warning', 'critical'],
    required: true
  },
  message: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  resolvedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes for frequently queried fields
alertSchema.index({ organization: 1 });
alertSchema.index({ severity: 1 });
alertSchema.index({ createdAt: -1 });
alertSchema.index({ resolvedAt: 1 });

module.exports = mongoose.model('Alert', alertSchema);