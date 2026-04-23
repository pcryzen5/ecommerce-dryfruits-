/**
 * Order Routes - Create orders and manage status (MongoDB version)
 */
const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { notifyAdmin, notifyCustomer } = require('../services/whatsapp');

const router = express.Router();

/**
 * GET /api/orders
 * List all orders (Admin only)
 */
router.get('/', verifyToken, isAdmin, async (req, res) => {
  try {
    const { status } = req.query;
    let filter = {};

    if (status) {
      filter.status = status;
    }

    const orders = await Order.find(filter).sort({ created_at: -1 });
    // Transform _id to id
    const transformed = orders.map(o => ({ ...o._doc, id: o._id }));
    res.json(transformed);
  } catch (err) {
    console.error('Get orders error:', err);
    res.status(500).json({ message: 'Server error fetching orders.' });
  }
});

/**
 * GET /api/orders/stats
 * Get order statistics (Admin only)
 */
router.get('/stats', verifyToken, isAdmin, async (req, res) => {
  try {
    // Total Revenue from Delivered orders
    const revenueResult = await Order.aggregate([
      { $match: { status: 'Delivered' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);
    const totalSales = revenueResult.length > 0 ? revenueResult[0].total : 0;

    // Active Orders (Pending or Shipped)
    const activeOrders = await Order.countDocuments({ status: { $in: ['Pending', 'Shipped'] } });

    // Total Orders count
    const totalOrders = await Order.countDocuments();

    // Total Products count
    const totalProducts = await Product.countDocuments();

    // Low Stock Alert (inStock is 0)
    const lowStock = await Product.countDocuments({ inStock: 0 });

    res.json({
      totalSales,
      activeOrders,
      totalOrders,
      totalProducts,
      lowStock
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ message: 'Server error fetching stats.' });
  }
});

/**
 * GET /api/orders/track/:id
 * Public - Track an order by ID (returns limited info for customer)
 */
router.get('/track/:id', async (req, res) => {
  try {
    const mongoose = require('mongoose');
    // Validate ObjectId format before querying
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ message: 'Order not found. Please check your Order ID.' });
    }

    const order = await Order.findById(req.params.id).select(
      'customerName status items total address created_at'
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found. Please check your Order ID.' });
    }

    res.json({
      id: order._id,
      customerName: order.customerName,
      status: order.status,
      items: order.items,
      total: order.total,
      address: order.address,
      created_at: order.created_at,
    });
  } catch (err) {
    console.error('Track order error:', err);
    res.status(500).json({ message: 'Server error tracking order.' });
  }
});

/**
 * POST /api/orders
 * Place a new order (Public)
 */
router.post('/', async (req, res) => {
  try {
    const { customerName, customerEmail, customerPhone, address, items, total, paymentMethod } = req.body;

    if (!customerName || !customerEmail || !items || !total) {
      return res.status(400).json({ message: 'Customer info, items, and total are required.' });
    }

    const order = new Order({
      customerName,
      customerEmail,
      customerPhone: customerPhone || '',
      address: address || '',
      items: items.map(item => ({
        ...item,
        productId: item.productId
      })),
      total:         parseFloat(total),
      paymentMethod: paymentMethod || 'cod',
      // Razorpay orders start as pending; COD stays pending until shipped
      paymentStatus: 'pending',
    });

    await order.save();

    // Fire WhatsApp notifications non-blocking (don't await)
    notifyAdmin(order).catch(() => {});
    notifyCustomer(order).catch(() => {});

    res.status(201).json({ ...order._doc, id: order._id });
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ message: 'Server error creating order.' });
  }
});

/**
 * PUT /api/orders/:id/status
 * Update order status (Admin only)
 */
router.put('/:id/status', verifyToken, isAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Shipped', 'Delivered'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Valid status required: Pending, Shipped, or Delivered.' });
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!order) {
      return res.status(404).json({ message: 'Order not found.' });
    }

    res.json({ ...order._doc, id: order._id });
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ message: 'Server error updating order.' });
  }
});

module.exports = router;
