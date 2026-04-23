/**
 * Payment Routes — Razorpay order creation & signature verification
 *
 * POST /api/payments/create-order  → creates Razorpay order, returns id + amount
 * POST /api/payments/verify        → verifies signature, marks order as paid
 */
const express = require('express');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const Order = require('../models/Order');
const { notifyPaymentSuccess } = require('../services/whatsapp');

const router = express.Router();

// Initialise Razorpay instance
const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/**
 * POST /api/payments/create-order
 * Body: { orderId: <our MongoDB order _id> }
 * Creates a Razorpay order for the given DB order.
 */
router.post('/create-order', async (req, res) => {
  try {
    const { orderId } = req.body;

    if (!orderId) {
      return res.status(400).json({ message: 'orderId is required.' });
    }

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    // Amount must be in paise (1 INR = 100 paise)
    const razorpayOrder = await razorpay.orders.create({
      amount:   Math.round(order.total * 100),
      currency: 'INR',
      receipt:  `receipt_${orderId}`,
      notes:    { orderId: orderId.toString() },
    });

    // Persist razorpay order id on our order
    order.razorpayOrderId = razorpayOrder.id;
    order.paymentMethod   = 'razorpay';
    await order.save();

    res.json({
      razorpayOrderId: razorpayOrder.id,
      amount:          razorpayOrder.amount,
      currency:        razorpayOrder.currency,
      keyId:           process.env.RAZORPAY_KEY_ID,
    });
  } catch (err) {
    console.error('Create Razorpay order error:', err);
    res.status(500).json({ message: 'Failed to create payment order.' });
  }
});

/**
 * POST /api/payments/verify
 * Body: { orderId, razorpayPaymentId, razorpayOrderId, razorpaySignature }
 * Validates HMAC signature and marks the order as paid.
 */
router.post('/verify', async (req, res) => {
  try {
    const { orderId, razorpayPaymentId, razorpayOrderId, razorpaySignature } = req.body;

    if (!orderId || !razorpayPaymentId || !razorpayOrderId || !razorpaySignature) {
      return res.status(400).json({ message: 'All payment fields are required.' });
    }

    // Compute expected signature
    const body = `${razorpayOrderId}|${razorpayPaymentId}`;
    const expectedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest('hex');

    if (expectedSignature !== razorpaySignature) {
      // Mark as failed
      await Order.findByIdAndUpdate(orderId, { paymentStatus: 'failed' });
      return res.status(400).json({ message: 'Payment verification failed. Invalid signature.' });
    }

    // Mark as paid
    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus:     'paid',
        razorpayPaymentId: razorpayPaymentId,
      },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    // Fire WhatsApp notification (non-blocking)
    notifyPaymentSuccess(order).catch(() => {});

    res.json({ success: true, orderId: order._id });
  } catch (err) {
    console.error('Verify payment error:', err);
    res.status(500).json({ message: 'Payment verification error.' });
  }
});

module.exports = router;
