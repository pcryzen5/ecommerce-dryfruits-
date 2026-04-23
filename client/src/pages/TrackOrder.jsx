/**
 * TrackOrder Page - Customer can check order status by Order ID
 */
import { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search, Package, Truck, CheckCircle, Clock,
  MapPin, ShoppingCart, Loader2, AlertTriangle, CreditCard
} from 'lucide-react';
import { trackOrder } from '../services/api';
import logo from '../assets/logo.png';

// Status timeline config
const STATUS_STEPS = [
  {
    key: 'Pending',
    label: 'Order Placed',
    desc: 'Your order has been received and is being prepared.',
    icon: Clock,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    activeBg: 'bg-amber-500',
  },
  {
    key: 'Shipped',
    label: 'Shipped',
    desc: 'Your order is on the way to your address.',
    icon: Truck,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    activeBg: 'bg-blue-500',
  },
  {
    key: 'Delivered',
    label: 'Delivered',
    desc: 'Your order has been delivered. Enjoy!',
    icon: CheckCircle,
    color: 'text-green-500',
    bg: 'bg-green-50',
    border: 'border-green-200',
    activeBg: 'bg-green-500',
  },
];

function getStepIndex(status) {
  return STATUS_STEPS.findIndex(s => s.key === status);
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export default function TrackOrder() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [orderId, setOrderId] = useState(searchParams.get('id') || '');
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    const trimmed = orderId.trim();
    if (!trimmed) { setError('Please enter an Order ID.'); return; }
    setError('');
    setOrder(null);
    setLoading(true);
    try {
      const res = await trackOrder(trimmed);
      setOrder(res.data);
      setSearchParams({ id: trimmed });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not find that order. Please check the ID and try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentStep = order ? getStepIndex(order.status) : -1;

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-forest-50 pt-28 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-forest-50 rounded-2xl flex items-center justify-center mx-auto mb-4 overflow-hidden p-1 shadow-sm border border-forest-100">
            <img src={logo} alt="Nature's Choice Logo" className="w-full h-full object-contain" />
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-forest-900">Track Your Order</h1>
          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Enter your Order ID to check the latest status
          </p>
        </div>

        {/* Search Form */}
        <div className="bg-white rounded-3xl shadow-sm border border-cream-200 p-6 mb-6">
          <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              <input
                id="order-id-input"
                type="text"
                placeholder="e.g. 6837abc12de456..."
                value={orderId}
                onChange={e => { setOrderId(e.target.value); setError(''); }}
                className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-sm outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100 transition-all font-mono placeholder-gray-400"
              />
            </div>
            <button
              id="track-submit"
              type="submit"
              disabled={loading}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-forest-800 to-forest-700 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:from-forest-700 hover:to-forest-600 transition-all duration-300 disabled:opacity-70 cursor-pointer shrink-0"
            >
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /> Tracking...</>
              ) : (
                <><Search className="w-4 h-4" /> Track Order</>
              )}
            </button>
          </form>

          {/* Error */}
          {error && (
            <div className="mt-4 flex items-start gap-2.5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Result */}
        {order && (
          <div className="space-y-5 animate-fade-in-up">

            {/* Status Summary Banner */}
            <div className={`rounded-3xl border p-6 ${
              order.status === 'Delivered' ? 'bg-green-50 border-green-200' :
              order.status === 'Shipped'   ? 'bg-blue-50 border-blue-200' :
                                             'bg-amber-50 border-amber-200'
            }`}>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Order ID</p>
                  <p className="font-mono text-xs text-gray-700 bg-white/60 px-2 py-1 rounded-lg inline-block break-all">
                    #{order.id}
                  </p>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold text-sm ${
                  order.status === 'Delivered' ? 'bg-green-500 text-white' :
                  order.status === 'Shipped'   ? 'bg-blue-500 text-white' :
                                                  'bg-amber-500 text-white'
                }`}>
                  {order.status === 'Pending' ? '⏳ Pending' :
                   order.status === 'Shipped' ? '🚚 Shipped' :
                   '✅ Delivered'}
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-gray-500 text-xs">Customer</p>
                  <p className="font-semibold text-gray-800">{order.customerName}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Order Date</p>
                  <p className="font-semibold text-gray-800">{formatDate(order.created_at)}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-xs">Payment</p>
                  <p className="font-semibold text-gray-800 flex items-center gap-1">
                    {order.paymentMethod === 'razorpay' ? 'Online' : 'COD'} — 
                    <span className={order.paymentStatus === 'paid' ? 'text-green-600' : 'text-amber-600'}>
                      {order.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            {/* Progress Timeline */}
            <div className="bg-white rounded-3xl border border-cream-200 p-6">
              <h3 className="font-heading text-lg font-bold text-forest-900 mb-6">Order Progress</h3>
              <div className="relative">
                {/* Connector line */}
                <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-cream-200" />

                <div className="space-y-6">
                  {STATUS_STEPS.map((step, idx) => {
                    const isCompleted = idx <= currentStep;
                    const isCurrent = idx === currentStep;
                    const Icon = step.icon;

                    return (
                      <div key={step.key} className="flex items-start gap-4 relative">
                        {/* Circle indicator */}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 z-10 border-2 transition-all ${
                          isCompleted
                            ? `${step.activeBg} border-transparent`
                            : 'bg-white border-cream-200'
                        }`}>
                          <Icon className={`w-4 h-4 ${isCompleted ? 'text-white' : 'text-gray-300'}`} />
                        </div>

                        {/* Content */}
                        <div className={`flex-1 pb-1 pt-1.5 ${!isCompleted && 'opacity-40'}`}>
                          <div className="flex items-center gap-2">
                            <p className={`font-bold text-sm ${isCompleted ? 'text-gray-900' : 'text-gray-400'}`}>
                              {step.label}
                            </p>
                            {isCurrent && (
                              <span className="text-[10px] font-semibold px-2 py-0.5 bg-forest-100 text-forest-700 rounded-full uppercase tracking-wide">
                                Current
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-3xl border border-cream-200 p-6">
              <h3 className="font-heading text-lg font-bold text-forest-900 mb-4 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-forest-600" />
                Items Ordered
              </h3>
              <div className="space-y-3">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-cream-50 rounded-xl">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-12 h-12 rounded-lg object-cover shrink-0 border border-cream-200"
                      />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-forest-900 truncate">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.weight} × {item.quantity}</p>
                    </div>
                    <p className="font-bold text-sm text-forest-700 shrink-0">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className="mt-4 pt-4 border-t border-cream-100 flex justify-between items-center">
                <span className="font-bold text-gray-700">Total</span>
                <span className="font-bold text-lg text-forest-800">
                  ₹{order.total.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Delivery Address */}
            {order.address && (
              <div className="bg-white rounded-3xl border border-cream-200 p-5 flex items-start gap-3">
                <div className="w-9 h-9 bg-forest-50 rounded-xl flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-forest-700" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Delivery Address</p>
                  <p className="text-sm text-gray-700 font-medium">{order.address}</p>
                </div>
              </div>
            )}

            {/* CTA */}
            <div className="flex gap-3">
              <Link to="/shop" className="flex-1 py-3 text-center bg-white border-2 border-forest-200 text-forest-800 rounded-xl font-semibold text-sm hover:bg-forest-50 transition-all">
                Continue Shopping
              </Link>
              <button
                onClick={() => { setOrder(null); setOrderId(''); setSearchParams({}); }}
                className="flex-1 py-3 bg-gradient-to-r from-forest-800 to-forest-700 text-white rounded-xl font-semibold text-sm hover:shadow-lg transition-all cursor-pointer"
              >
                Track Another Order
              </button>
            </div>

          </div>
        )}

        {/* Empty state hint (shown before first search) */}
        {!order && !loading && !error && (
          <div className="text-center py-8 text-gray-400">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Your Order ID was shown on the confirmation screen<br />and sent to your email/WhatsApp.</p>
          </div>
        )}

      </div>
    </div>
  );
}
