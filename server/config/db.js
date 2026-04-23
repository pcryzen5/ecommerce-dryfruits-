/**
 * Database Configuration - MongoDB setup with Mongoose
 * Connects to MongoDB Atlas or local instance via URI
 */
const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/dryfruitswala';

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected successfully'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });

const db = mongoose.connection;

module.exports = db;
