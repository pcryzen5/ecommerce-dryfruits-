/**
 * DryfruitsWala API Server
 * Express.js entry point
 */
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images as static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Initialize Database (tables created on import) ---
require('./config/db');

// --- Routes ---
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/payments', require('./routes/payments'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/contact', require('./routes/contact'));

// --- Health check ---
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'DryfruitsWala API is running 🌰' });
});

// --- Error handling middleware ---
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal server error.' });
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`\n🌰 DryfruitsWala API running at http://localhost:${PORT}`);
  console.log(`📦 Uploads served from http://localhost:${PORT}/uploads`);
  console.log(`💚 Health check: http://localhost:${PORT}/api/health\n`);
});
