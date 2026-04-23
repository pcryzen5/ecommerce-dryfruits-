/**
 * WhatsApp Notification Service - Twilio
 * Sends order alerts to admin and confirmation to customer
 * Both functions are fire-and-forget (non-blocking)
 */
require('dotenv').config();

const ACCOUNT_SID = process.env.TWILIO_ACCOUNT_SID;
const AUTH_TOKEN = process.env.TWILIO_AUTH_TOKEN;
const FROM = process.env.TWILIO_WHATSAPP_FROM; // e.g. whatsapp:+14155238886
const ADMIN_NUMBER = process.env.ADMIN_WHATSAPP_NUMBER; // e.g. whatsapp:+919876543210

/**
 * Check if Twilio credentials are configured
 */
function isConfigured() {
  return ACCOUNT_SID && AUTH_TOKEN && FROM && ADMIN_NUMBER;
}

/**
 * Format Indian date/time
 */
function formatDateTime(date = new Date()) {
  return date.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Normalize phone number to WhatsApp format
 * Adds +91 if number is 10 digits and doesn't start with +
 */
function toWhatsAppNumber(phone) {
  if (!phone) return null;
  let num = String(phone).replace(/\D/g, ''); // strip non-digits
  if (num.length === 10) num = '91' + num;
  return `whatsapp:+${num}`;
}

/**
 * Send a WhatsApp message via Twilio
 */
async function sendMessage(to, body) {
  const client = require('twilio')(ACCOUNT_SID, AUTH_TOKEN);
  return client.messages.create({ from: FROM, to, body });
}

/**
 * Notify admin of a new order
 * @param {Object} order - Mongoose order document
 */
async function notifyAdmin(order) {
  if (!isConfigured()) {
    console.log('⚠️  WhatsApp not configured — skipping admin notification');
    return;
  }

  try {
    const itemLines = order.items
      .map(item => ` • ${item.name} ${item.weight || ''} × ${item.quantity} — ₹${(item.price * item.quantity).toLocaleString('en-IN')}`)
      .join('\n');

    const paymentMethodLabel = order.paymentMethod === 'razorpay' ? 'Online (Razorpay)' : 'Cash on Delivery';
    const paymentStatusLabel = order.paymentStatus === 'paid' ? '✅ Paid' : '⏳ Pending';

    const body =
      `🛒 *New Order — DryfruitsWala*\n\n` +
      `📦 Order ID: #${order._id}\n` +
      `👤 Customer: ${order.customerName}\n` +
      `📱 WhatsApp: ${order.customerPhone || 'N/A'}\n` +
      `📍 Address: ${order.address || 'N/A'}\n\n` +
      `🍁 *Items:*\n${itemLines}\n\n` +
      `💰 Total: ₹${order.total.toLocaleString('en-IN')}\n` +
      `💳 Payment: ${paymentMethodLabel} (${paymentStatusLabel})\n` +
      `🕐 ${formatDateTime(order.created_at)}`;

    await sendMessage(ADMIN_NUMBER, body);
    console.log('✅ Admin WhatsApp notification sent');
  } catch (err) {
    console.error('❌ Failed to send admin WhatsApp:', err.message);
  }
}

/**
 * Notify customer that their order was placed
 * @param {Object} order - Mongoose order document
 */
async function notifyCustomer(order) {
  if (!isConfigured()) {
    console.log('⚠️  WhatsApp not configured — skipping customer notification');
    return;
  }

  const customerNumber = toWhatsAppNumber(order.customerPhone);
  if (!customerNumber) {
    console.log('⚠️  No customer phone number — skipping customer notification');
    return;
  }

  try {
    const firstName = order.customerName.split(' ')[0];
    const paymentMethodLabel = order.paymentMethod === 'razorpay' ? 'Online (Razorpay)' : 'Cash on Delivery';
    const paymentStatusLabel = order.paymentStatus === 'paid' ? '✅ Paid' : '⏳ Pending';
    
    let paymentAction = '';
    if (order.paymentMethod === 'razorpay' && order.paymentStatus === 'pending') {
      paymentAction = '\nPlease complete your payment to process the order.';
    }

    const body =
      `✅ *Order Confirmed — DryfruitsWala*\n\n` +
      `Hi ${firstName}! Your order has been placed successfully 🎉${paymentAction}\n\n` +
      `📦 Order ID: #${order._id}\n` +
      `💰 Total: ₹${order.total.toLocaleString('en-IN')}\n` +
      `💳 Payment: ${paymentMethodLabel} — ${paymentStatusLabel}\n\n` +
      `We'll pack and ship your order within 24 hours.\n` +
      `Estimated delivery: 3–5 business days.\n\n` +
      `Thank you for choosing DryfruitsWala! 🌰`;

    await sendMessage(customerNumber, body);
    console.log('✅ Customer WhatsApp notification sent');
  } catch (err) {
    console.error('❌ Failed to send customer WhatsApp:', err.message);
  }
}

/**
 * Notify customer that their payment was received
 */
async function notifyPaymentSuccess(order) {
  if (!isConfigured()) return;
  const customerNumber = toWhatsAppNumber(order.customerPhone);
  if (!customerNumber) return;

  try {
    const body =
      `💰 *Payment Received — DryfruitsWala*\n\n` +
      `Hi ${order.customerName.split(' ')[0]}! We've received your payment of ₹${order.total.toLocaleString('en-IN')} for Order #${order._id}.\n\n` +
      `Your order is now moving to the packaging stage 📦. We'll update you once it's shipped!\n\n` +
      `Track your order here: ${process.env.CLIENT_URL || 'http://localhost:5173'}/track-order?id=${order._id}`;

    await sendMessage(customerNumber, body);
  } catch (err) {
    console.error('❌ Failed to send payment success WhatsApp:', err.message);
  }
}

module.exports = { notifyAdmin, notifyCustomer, notifyPaymentSuccess };
