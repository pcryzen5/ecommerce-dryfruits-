/**
 * Contact Routes - Handle contact form submissions (MongoDB version)
 */
const express = require('express');
const Contact = require('../models/Contact');

const router = express.Router();

/**
 * POST /api/contact
 * Submit a contact form
 */
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ message: 'Name, email, and message are required.' });
    }

    const contact = new Contact({
      name,
      email,
      phone: phone || '',
      message
    });

    await contact.save();
    res.status(201).json({ message: 'Message sent successfully! We will get back to you soon.', id: contact._id });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ message: 'Server error sending message.' });
  }
});

module.exports = router;
