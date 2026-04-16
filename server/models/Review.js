const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  authorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  targetId: { type: mongoose.Schema.Types.ObjectId, required: true },
  type: { type: String, enum: ['host_review', 'vehicle_review'], required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  comment: { type: String },
  metrics: {
    spotless: { type: Boolean, default: false },
    onTime: { type: Boolean, default: false }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', reviewSchema);
