const mongoose = require('mongoose');

const intentSchema = new mongoose.Schema({
  label: {
    type: String,
    required: true,
    unique: true
  },
  description: String,
  examples: [String],
  responseTemplate: String,
  requiresAgent: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Intent', intentSchema);
