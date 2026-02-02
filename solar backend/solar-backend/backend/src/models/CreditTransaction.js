const mongoose = require('mongoose');

const creditTransactionSchema = new mongoose.Schema({
  senderOrganization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: true
  },
  receiverOrganization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization'
  },
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  type: {
    type: String,
    enum: ['earn', 'share', 'redeem'],
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Indexes for frequently queried fields
creditTransactionSchema.index({ senderOrganization: 1 });
creditTransactionSchema.index({ receiverOrganization: 1 });
creditTransactionSchema.index({ type: 1 });
creditTransactionSchema.index({ timestamp: -1 });

module.exports = mongoose.model('CreditTransaction', creditTransactionSchema);