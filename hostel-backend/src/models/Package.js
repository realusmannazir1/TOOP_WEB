const mongoose = require('mongoose');

const packageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Package title is required'],
  },
  slug: {
    type: String,
    unique: true,
  },
  category: {
    type: String,
    enum: ['dorm', 'private', 'deluxe', 'suite'],
    required: true,
  },
  description: String,
  shortDescription: String,
  price: {
    type: Number,
    required: [true, 'Price is required'],
  },
  currency: {
    type: String,
    default: 'PKR',
  },
  inclusions: [String],
  exclusions: [String],
  images: [String],
  capacity: {
    type: Number,
    default: 1,
  },
  amenities: [String],
  status: {
    type: String,
    enum: ['active', 'inactive', 'archived'],
    default: 'active',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Package', packageSchema);
