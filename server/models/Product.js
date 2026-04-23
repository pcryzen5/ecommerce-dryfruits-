const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  category: {
    type: String,
    required: true,
    trim: true,
  },
  price: {
    type: Number,
    required: true,
  },
  salePrice: {
    type: Number,
    default: null,
  },
  weight: {
    type: String,
    default: '250g',
  },
  image: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  nutrition: {
    type: String,
    default: '',
  },
  inStock: {
    type: Number,
    default: 1, // Using integer 1/0 to match previous SQLite implementation if needed, but Number works
  },
  rating: {
    type: Number,
    default: 0,
  },
  onSale: {
    type: Number,
    default: 0,
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

// Index for search
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);
