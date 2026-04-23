/**
 * Product Routes - CRUD operations with MongoDB and image upload
 */
const express = require('express');
const multer = require('multer');
const path = require('path');
const Product = require('../models/Product');
const Review = require('../models/Review');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Multer configuration for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png|webp/;
    const mimetype = filetypes.test(file.mimetype);
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Only image files (jpeg, jpg, png, webp) are allowed.'));
  }
});

/**
 * GET /api/products
 * List all products with optional category filter
 */
router.get('/', async (req, res) => {
  try {
    const { category, search } = req.query;
    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(filter).sort({ created_at: -1 });
    // Transform _id to id for frontend compatibility
    const transformed = products.map(p => ({ ...p._doc, id: p._id }));
    res.json(transformed);
  } catch (err) {
    console.error('Get products error:', err);
    res.status(500).json({ message: 'Server error fetching products.' });
  }
});

/**
 * GET /api/products/:id
 * Get single product with its reviews
 */
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const reviews = await Review.find({ productId: req.params.id }).sort({ created_at: -1 });
    res.json({ ...product._doc, id: product._id, reviews });
  } catch (err) {
    console.error('Get product error:', err);
    res.status(500).json({ message: 'Server error.' });
  }
});

/**
 * POST /api/products
 * Create a new product (Admin only)
 */
router.post('/', verifyToken, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const { name, category, price, salePrice, weight, description, nutrition, inStock, onSale } = req.body;

    if (!name || !category || !price) {
      return res.status(400).json({ message: 'Name, category, and price are required.' });
    }

    // Use uploaded image path or provided URL
    let image = req.body.imageUrl || '';
    if (req.file) {
      image = `/uploads/${req.file.filename}`;
    }

    const product = new Product({
      name,
      category,
      price: parseFloat(price),
      salePrice: salePrice ? parseFloat(salePrice) : null,
      weight: weight || '250g',
      image,
      description: description || '',
      nutrition: nutrition || '',
      inStock: inStock !== undefined ? parseInt(inStock) : 1,
      onSale: onSale !== undefined ? parseInt(onSale) : 0
    });

    await product.save();
    res.status(201).json({ ...product._doc, id: product._id });
  } catch (err) {
    console.error('Create product error:', err);
    res.status(500).json({ message: 'Server error creating product.' });
  }
});

/**
 * PUT /api/products/:id
 * Update a product (Admin only)
 */
router.put('/:id', verifyToken, isAdmin, upload.single('image'), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const { name, category, price, salePrice, weight, description, nutrition, inStock, onSale } = req.body;

    // Handle image update
    if (req.file) {
      product.image = `/uploads/${req.file.filename}`;
    } else if (req.body.imageUrl) {
      product.image = req.body.imageUrl;
    }

    // Update other fields
    product.name = name || product.name;
    product.category = category || product.category;
    product.price = price ? parseFloat(price) : product.price;
    product.salePrice = salePrice ? parseFloat(salePrice) : product.salePrice;
    product.weight = weight || product.weight;
    product.description = description !== undefined ? description : product.description;
    product.nutrition = nutrition !== undefined ? nutrition : product.nutrition;
    product.inStock = inStock !== undefined ? parseInt(inStock) : product.inStock;
    product.onSale = onSale !== undefined ? parseInt(onSale) : product.onSale;

    await product.save();
    res.json({ ...product._doc, id: product._id });
  } catch (err) {
    console.error('Update product error:', err);
    res.status(500).json({ message: 'Server error updating product.' });
  }
});

/**
 * DELETE /api/products/:id
 * Delete a product (Admin only)
 */
router.delete('/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const result = await Product.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    // Also delete associated reviews
    await Review.deleteMany({ productId: req.params.id });

    res.json({ message: 'Product deleted successfully.' });
  } catch (err) {
    console.error('Delete product error:', err);
    res.status(500).json({ message: 'Server error deleting product.' });
  }
});

module.exports = router;
