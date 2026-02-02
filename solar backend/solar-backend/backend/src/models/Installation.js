const mongoose = require('mongoose');

const installationSchema = new mongoose.Schema({
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  capacityKW: {
    type: Number,
    required: true,
    min: 0
  },
  installationDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'maintenance'],
    default: 'active'
  },
  lastMaintenanceDate: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes for frequently queried fields
installationSchema.index({ organization: 1 });
installationSchema.index({ status: 1 });
installationSchema.index({ installationDate: -1 });

module.exports = mongoose.model('Installation', installationSchema);