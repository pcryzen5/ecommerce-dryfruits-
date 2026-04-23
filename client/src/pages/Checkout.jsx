/**
 * Checkout Page — Shipping details + Payment method (Razorpay / COD)
 *
 * Flow:
 *  1. User fills shipping form + picks COD or Razorpay
 *  2. POST /api/orders  → creates the DB order (status: Pending, paymentStatus: pending)
 *  3a. COD  → done, show success screen
 *  3b. Razorpay → POST /api/payments/create-order → open Razorpay modal
 *               → on payment success: POST /api/payments/verify → show success
 */
import { useState, useEffect, useCallback } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  ShieldCheck, Truck, CreditCard, ChevronLeft,
  CheckCircle, Loader2, Package, MapPin, Wallet,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createRazorpayOrder, verifyPayment } from '../services/api';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';

/* ── Razorpay script loader ─────────────────────────── */
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-checkout-js')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id  = 'razorpay-checkout-js';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload  = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

/* ── Payment method option card ─────────────────────── */
function PaymentOption({ id, selected, onSelect, icon: Icon, label, sub, badge }) {
  return (
    <button
      type="button"
      id={id}
      onClick={onSelect}
      className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
        selected
          ? 'border-forest-600 bg-forest-50'
          : 'border-cream-200 bg-white hover:border-forest-300 hover:bg-cream-50'
      }`}
    >
      {/* Radio dot */}
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
        selected ? 'border-forest-700' : 'border-gray-300'
      }`}>
        {selected && <div className="w-2.5 h-2.5 rounded-full bg-forest-700" />}
      </div>

      {/* Icon */}
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
        selected ? 'bg-forest-100' : 'bg-cream-100'
      }`}>
        <Icon className={`w-5 h-5 ${selected ? 'text-forest-700' : 'text-gray-500'}`} />
      </div>

      {/* Label */}
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-bold ${selected ? 'text-forest-900' : 'text-gray-800'}`}>{label}</p>
        <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
      </div>

      {badge && (
        <span className="text-[10px] font-bold px-2 py-0.5 bg-green-100 text-green-700 rounded-full shrink-0">
          {badge}
        </span>
      )}
    </button>
  );
}

/* ── Main Component ──────────────────────────────────── */
export default function Checkout() {
  const { cartItems, cartTotal, clearCart, checkout } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading]   = useState(false);
  const [success, setSuccess]   = useState(false);
  const [orderId, setOrderId]   = useState(null);
  const [payMethod, setPayMethod] = useState('cod'); // 'cod' | 'razorpay'
  const [paymentTag, setPaymentTag] = useState(''); // shown on success

  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', address: '', city: '', pincode: '',
  });
  const [errors, setErrors] = useState({});

  /* Auto-fill from user profile */
  useEffect(() => {
    if (user) {
      const nameParts    = (user.name || '').split(' ');
      const addressParts = (user.address || '').split(',');
      setForm(prev => ({
        ...prev,
        firstName: nameParts[0] || '',
        lastName:  nameParts.slice(1).join(' ') || '',
        email:     user.email || '',
        phone:     user.whatsapp?.replace(/^\+91/, '').trim() || '',
        address:   addressParts[0]?.trim() || '',
        city:      addressParts[1]?.trim() || '',
        pincode:   addressParts[2]?.replace(/[^\d]/g, '').trim() || '',
      }));
    }
  }, [user]);

  /* Empty cart guard */
  if (cartItems.length === 0 && !success) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="w-20 h-20 bg-cream-100 rounded-full flex items-center justify-center mb-6">
          <Package className="w-10 h-10 text-wood-400" />
        </div>
        <h2 className="font-heading text-3xl font-bold text-forest-800">Your cart is empty</h2>
        <p className="text-gray-500 mt-2 mb-8 max-w-sm">
          Please add some items to your cart before proceeding to checkout.
        </p>
        <Link to="/shop"><Button size="lg">Explore Products</Button></Link>
      </div>
    );
  }

  /* Validation */
  const validate = () => {
    const e = {};
    if (!form.firstName.trim()) e.firstName = 'First name is required';
    if (!form.email.trim())     e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email';
    if (!form.phone.trim())     e.phone   = 'Phone is required';
    if (!form.address.trim())   e.address = 'Address is required';
    if (!form.city.trim())      e.city    = 'City is required';
    if (!form.pincode.trim())   e.pincode = 'Pincode is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ── Submit handler ─── */
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);

    const customerDetails = {
      customerName:  `${form.firstName} ${form.lastName}`.trim(),
      customerEmail: form.email,
      customerPhone: form.phone,
      address:       `${form.address}, ${form.city} - ${form.pincode}`,
      paymentMethod: payMethod,
    };

    /* Step 1 — Create DB order */
    const result = await checkout(customerDetails);
    if (!result.success) {
      alert(result.message || 'Error placing order. Please try again.');
      setLoading(false);
      return;
    }

    const newOrderId = result.orderId;

    /* Step 2a — COD: done */
    if (payMethod === 'cod') {
      setOrderId(newOrderId);
      setPaymentTag('Cash on Delivery');
      setSuccess(true);
      clearCart();
      window.scrollTo(0, 0);
      setLoading(false);
      return;
    }

    /* Step 2b — Razorpay */
    const scriptLoaded = await loadRazorpayScript();
    if (!scriptLoaded) {
      alert('Failed to load Razorpay. Check your internet connection and try again.');
      setLoading(false);
      return;
    }

    let rpOrder;
    try {
      const rpRes = await createRazorpayOrder(newOrderId);
      rpOrder = rpRes.data;
    } catch (err) {
      alert('Could not initiate payment. Please try again.');
      setLoading(false);
      return;
    }

    const options = {
      key:      rpOrder.keyId,
      amount:   rpOrder.amount,
      currency: rpOrder.currency,
      name:     'DryfruitsWala',
      description: `Order #${newOrderId}`,
      order_id: rpOrder.razorpayOrderId,
      prefill: {
        name:    customerDetails.customerName,
        email:   form.email,
        contact: form.phone,
      },
      theme: { color: '#6a7f1c' },

      handler: async (response) => {
        try {
          await verifyPayment({
            orderId:            newOrderId,
            razorpayPaymentId:  response.razorpay_payment_id,
            razorpayOrderId:    response.razorpay_order_id,
            razorpaySignature:  response.razorpay_signature,
          });
          setOrderId(newOrderId);
          setPaymentTag('Paid via Razorpay ✓');
          setSuccess(true);
          clearCart();
          window.scrollTo(0, 0);
        } catch {
          alert('Payment verification failed. Please contact support with your Order ID: ' + newOrderId);
        } finally {
          setLoading(false);
        }
      },

      modal: {
        ondismiss: () => {
          setLoading(false);
          alert('Payment cancelled. Your order is saved — complete payment anytime using Order ID: ' + newOrderId);
        },
      },
    };

    // eslint-disable-next-line no-undef
    const rzp = new window.Razorpay(options);
    rzp.open();
  }, [form, payMethod, checkout, clearCart]);

  /* ── Success screen ─── */
  if (success) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-xl border border-cream-200 p-8 sm:p-12 max-w-xl w-full text-center animate-fade-in-up">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="font-heading text-3xl font-bold text-forest-950">Order Placed!</h2>
          <p className="text-gray-500 mt-2">Thank you for shopping with DryfruitsWala.</p>

          {/* Order ID */}
          <div className="mt-5 px-5 py-4 bg-forest-50 border border-forest-200 rounded-2xl">
            <p className="text-xs text-forest-600 font-semibold uppercase tracking-wider mb-1">Your Order ID</p>
            <p className="font-mono text-base font-bold text-forest-900 break-all">#{orderId}</p>
            <p className="text-xs text-gray-400 mt-1">Save this to track your order</p>
          </div>

          {/* Payment badge */}
          {paymentTag && (
            <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-xs font-semibold text-green-700">{paymentTag}</span>
            </div>
          )}

          {/* Next steps */}
          <div className="mt-5 p-5 bg-cream-50 rounded-2xl border border-cream-200 text-left">
            <h4 className="font-bold text-forest-800 mb-2">Next Steps</h4>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex gap-2"><span className="text-green-600 font-bold">•</span>We'll send updates to {form.email}</li>
              <li className="flex gap-2"><span className="text-green-600 font-bold">•</span>Items will be packed and shipped within 24 hours</li>
              <li className="flex gap-2"><span className="text-green-600 font-bold">•</span>Estimated delivery: 3-5 business days</li>
            </ul>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to={`/track-order?id=${orderId}`} className="flex-1">
              <Button variant="outline" className="w-full">Track My Order</Button>
            </Link>
            <Link to="/shop" className="flex-1">
              <Button className="w-full">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  /* ── Checkout form ─── */
  return (
    <div className="min-h-screen bg-cream-50 pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mb-10">
          <Link to="/shop" className="inline-flex items-center gap-2 text-forest-700 font-medium hover:text-forest-600 mb-4 transition-colors">
            <ChevronLeft className="w-4 h-4" /> Back to Shop
          </Link>
          <h1 className="font-heading text-4xl font-bold text-forest-900">Checkout</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

          {/* ── Left: Shipping + Payment ── */}
          <div className="lg:col-span-7 space-y-8">

            {/* Shipping */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-cream-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-forest-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-forest-700" />
                </div>
                <h3 className="font-heading text-xl font-bold text-forest-900">Shipping Details</h3>
              </div>

              <form id="checkout-form" onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input label="First Name" placeholder="Rahul" value={form.firstName}
                    onChange={(e) => setForm(p => ({ ...p, firstName: e.target.value }))} error={errors.firstName} required />
                  <Input label="Last Name" placeholder="Sharma" value={form.lastName}
                    onChange={(e) => setForm(p => ({ ...p, lastName: e.target.value }))} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input label="Email Address" type="email" placeholder="rahul@example.com" value={form.email}
                    onChange={(e) => setForm(p => ({ ...p, email: e.target.value }))} error={errors.email} required />
                  <Input label="Phone Number" type="tel" placeholder="98765 43210" value={form.phone}
                    onChange={(e) => setForm(p => ({ ...p, phone: e.target.value }))} error={errors.phone} required />
                </div>
                <Input label="Shipping Address" type="textarea" placeholder="Street, locality, landmark..." value={form.address}
                  onChange={(e) => setForm(p => ({ ...p, address: e.target.value }))} error={errors.address} required />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <Input label="City" placeholder="New Delhi" value={form.city}
                    onChange={(e) => setForm(p => ({ ...p, city: e.target.value }))} error={errors.city} required />
                  <Input label="Pincode" placeholder="110001" value={form.pincode}
                    onChange={(e) => setForm(p => ({ ...p, pincode: e.target.value }))} error={errors.pincode} required />
                </div>
              </form>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-cream-200">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-amber-600" />
                </div>
                <h3 className="font-heading text-xl font-bold text-forest-900">Payment Method</h3>
              </div>

              <div className="space-y-3">
                <PaymentOption
                  id="pay-razorpay"
                  selected={payMethod === 'razorpay'}
                  onSelect={() => setPayMethod('razorpay')}
                  icon={CreditCard}
                  label="Pay Online — Razorpay"
                  sub="Cards, UPI, Net Banking, Wallets"
                  badge="Instant"
                />
                <PaymentOption
                  id="pay-cod"
                  selected={payMethod === 'cod'}
                  onSelect={() => setPayMethod('cod')}
                  icon={Wallet}
                  label="Cash on Delivery"
                  sub="Pay at your doorstep when you receive the package"
                  badge="No extra charge"
                />
              </div>

              {payMethod === 'razorpay' && (
                <p className="mt-4 text-xs text-gray-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-green-500" />
                  Secured by Razorpay — 256-bit SSL encrypted
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              form="checkout-form"
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-gradient-to-r from-forest-800 to-forest-700 text-white rounded-2xl font-bold text-base hover:shadow-lg hover:from-forest-700 hover:to-forest-600 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-70 cursor-pointer"
            >
              {loading ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
              ) : payMethod === 'razorpay' ? (
                <><CreditCard className="w-5 h-5" /> Pay ₹{cartTotal.toLocaleString()} Securely</>
              ) : (
                <>Place Order — ₹{cartTotal.toLocaleString()} (COD)</>
              )}
            </button>

            {/* Security bar */}
            <div className="flex flex-wrap items-center justify-center gap-6 px-4">
              <div className="flex items-center gap-2 text-xs text-gray-400"><ShieldCheck className="w-4 h-4 text-forest-600" /> SECURE CHECKOUT</div>
              <div className="flex items-center gap-2 text-xs text-gray-400"><Truck className="w-4 h-4 text-forest-600" /> FAST DELIVERY</div>
              <div className="w-full text-center text-[10px] text-gray-300 uppercase">NATURE&apos;S CHOICE GUARANTEES QUALITY ON EVERY ORDER</div>
            </div>
          </div>

          {/* ── Right: Order Summary ── */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-cream-200 sticky top-24">
              <h3 className="font-heading text-xl font-bold text-forest-900 mb-6 border-b border-cream-100 pb-4">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={`${item.productId}-${item.weight}`} className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl bg-cream-50 overflow-hidden shrink-0 border border-cream-200">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-forest-900 truncate">{item.name}</h4>
                      <p className="text-xs text-gray-500">{item.weight} × {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-forest-800">₹{(item.price * item.quantity).toLocaleString()}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-cream-200">
                <div className="flex justify-between text-sm text-gray-600"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
                <div className="flex justify-between text-sm text-gray-600"><span>Shipping</span><span className="text-green-600 font-medium">FREE</span></div>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Payment</span>
                  <span className="font-medium text-gray-700">{payMethod === 'razorpay' ? 'Online (Razorpay)' : 'Cash on Delivery'}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-forest-950 pt-2 border-t border-cream-100">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Guarantees */}
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="bg-cream-50 p-3 rounded-xl text-center">
                  <ShieldCheck className="w-5 h-5 text-forest-700 mx-auto mb-1" />
                  <p className="text-[10px] font-bold text-forest-900 uppercase">Quality Insured</p>
                </div>
                <div className="bg-cream-50 p-3 rounded-xl text-center">
                  <Truck className="w-5 h-5 text-forest-700 mx-auto mb-1" />
                  <p className="text-[10px] font-bold text-forest-900 uppercase">Tracked Box</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
