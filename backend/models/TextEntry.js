const mongoose = require('mongoose');

const textEntrySchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
}, { collection: 'text' });

module.exports = mongoose.model('TextEntry', textEntrySchema);
