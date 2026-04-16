const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  brand: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  location: { type: String, required: true },
  rates: {
    daily: { type: Number, required: true },
    weekly: { type: Number },
    monthly: { type: Number }
  },
  availability: {
    startDate: { type: Date },
    endDate: { type: Date }
  },
  images: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Listing', listingSchema);
