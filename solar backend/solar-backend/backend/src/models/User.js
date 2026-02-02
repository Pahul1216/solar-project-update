const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['school', 'sme', 'technician', 'government', 'community'],
    required: true
  },
  organization: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Organization',
    required: function() {
      return this.role === 'school' || this.role === 'sme';
    }
  },
  refreshToken: {
    type: String
  }
}, {
  timestamps: true
});

// Indexes for frequently queried fields
userSchema.index({ organization: 1 });
userSchema.index({ role: 1 });

module.exports = mongoose.model('User', userSchema);