/**
 * Review Routes - Add reviews to products (MongoDB version)
 */
const express = require('express');
const Review = require('../models/Review');
const Product = require('../models/Product');

const router = express.Router();

/**
 * POST /api/reviews
 * Add a review to a product
 */
router.post('/', async (req, res) => {
  try {
    const { productId, userName, rating, comment } = req.body;

    if (!productId || !userName || !rating) {
      return res.status(400).json({ message: 'Product ID, user name, and rating are required.' });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
    }

    // Check product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const review = new Review({
      productId,
      userName,
      rating: parseInt(rating),
      comment: comment || ''
    });

    await review.save();

    // Update product average rating
    const reviews = await Review.find({ productId });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    product.rating = Math.round(avgRating * 10) / 10;
    await product.save();

    res.status(201).json({ ...review._doc, id: review._id });
  } catch (err) {
    console.error('Create review error:', err);
    res.status(500).json({ message: 'Server error creating review.' });
  }
});

module.exports = router;
