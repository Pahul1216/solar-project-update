const mongoose = require('mongoose');

const maintenanceRecordSchema = new mongoose.Schema({
  installation: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Installation',
    required: true
  },
  scheduledDate: {
    type: Date
  },
  completionDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['scheduled', 'in_progress', 'completed'],
    default: 'scheduled'
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Indexes for frequently queried fields
maintenanceRecordSchema.index({ installation: 1 });
maintenanceRecordSchema.index({ status: 1 });
maintenanceRecordSchema.index({ scheduledDate: 1 });

module.exports = mongoose.model('MaintenanceRecord', maintenanceRecordSchema);