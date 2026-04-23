/**
 * Order List - Admin order management with status toggles
 */
import { useEffect, useState } from 'react';
import {
  ShoppingBag, Filter, ChevronDown, ChevronUp,
  Package, Truck, CheckCircle, Clock, Loader2,
  CreditCard, Wallet
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext';

const statusConfig = {
  Pending: { color: 'bg-yellow-100 text-yellow-700 border-yellow-200', icon: Clock },
  Shipped: { color: 'bg-blue-100 text-blue-700 border-blue-200', icon: Truck },
  Delivered: { color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle },
};

export default function OrderList() {
  const { orders, fetchOrders, changeOrderStatus, loading } = useOrders();
  const [filterStatus, setFilterStatus] = useState('');
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    fetchOrders(filterStatus ? { status: filterStatus } : {});
  }, [fetchOrders, filterStatus]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    await changeOrderStatus(orderId, newStatus);
    setUpdatingId(null);
  };

  const toggleExpand = (id) => {
    setExpandedOrder(expandedOrder === id ? null : id);
  };

  const statusCounts = {
    all: orders.length,
    Pending: orders.filter(o => o.status === 'Pending').length,
    Shipped: orders.filter(o => o.status === 'Shipped').length,
    Delivered: orders.filter(o => o.status === 'Delivered').length,
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-500 mt-1">{orders.length} total orders</p>
        </div>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { label: 'All Orders', value: '', count: statusCounts.all },
          { label: 'Pending', value: 'Pending', count: statusCounts.Pending },
          { label: 'Shipped', value: 'Shipped', count: statusCounts.Shipped },
          { label: 'Delivered', value: 'Delivered', count: statusCounts.Delivered },
        ].map(tab => (
          <button
            key={tab.value}
            onClick={() => setFilterStatus(tab.value)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
              filterStatus === tab.value
                ? 'bg-forest-800 text-white shadow-lg'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-forest-50'
            }`}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Orders */}
      {loading ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
          <Loader2 className="w-8 h-8 text-forest-600 animate-spin mx-auto" />
          <p className="text-gray-400 mt-3">Loading orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
          <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No orders found</p>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map(order => {
            const config = statusConfig[order.status] || statusConfig.Pending;
            const StatusIcon = config.icon;
            const isExpanded = expandedOrder === order.id;

            return (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                {/* Order Header */}
                <div
                  className="flex items-center justify-between p-5 cursor-pointer"
                  onClick={() => toggleExpand(order.id)}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-forest-50 rounded-xl flex items-center justify-center">
                      <Package className="w-5 h-5 text-forest-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3">
                        <p className="font-bold text-gray-900">Order #{order.id}</p>
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {order.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 mt-0.5">
                        {order.customerName} · {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </p>
                      <div className="flex items-center gap-3 mt-1 text-xs">
                        <span className="flex items-center gap-1 text-gray-500">
                          {order.paymentMethod === 'razorpay' ? <CreditCard className="w-3 h-3" /> : <Wallet className="w-3 h-3" />}
                          {order.paymentMethod === 'razorpay' ? 'Razorpay' : 'COD'}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          order.paymentStatus === 'paid' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'
                        }`}>
                          {order.paymentStatus === 'paid' ? 'Paid' : 'Pending'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-bold text-gray-900 text-lg">₹{order.total?.toLocaleString()}</p>
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 pb-5 border-t border-gray-100 pt-5 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Customer Info */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Customer Details</h4>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-gray-400">Name:</span> <span className="font-medium text-gray-900">{order.customerName}</span></p>
                          <p><span className="text-gray-400">Email:</span> <span className="font-medium text-gray-900">{order.customerEmail}</span></p>
                          <p><span className="text-gray-400">Phone:</span> <span className="font-medium text-gray-900">{order.customerPhone || '—'}</span></p>
                          <p><span className="text-gray-400">Address:</span> <span className="font-medium text-gray-900">{order.address || '—'}</span></p>
                        </div>
                        
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mt-5 mb-3">Payment Info</h4>
                        <div className="space-y-2 text-sm">
                          <p><span className="text-gray-400">Method:</span> <span className="font-medium text-gray-900 uppercase">{order.paymentMethod || 'COD'}</span></p>
                          <p><span className="text-gray-400">Status:</span> <span className={`font-bold ${order.paymentStatus === 'paid' ? 'text-green-600' : 'text-amber-600'}`}>{order.paymentStatus === 'paid' ? 'PAID' : 'PENDING'}</span></p>
                          {order.razorpayPaymentId && (
                            <p><span className="text-gray-400">RP Payment ID:</span> <span className="font-mono text-xs text-gray-600 bg-gray-50 px-1.5 py-0.5 rounded">{order.razorpayPaymentId}</span></p>
                          )}
                        </div>
                      </div>

                      {/* Order Items */}
                      <div>
                        <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Order Items</h4>
                        <div className="space-y-2">
                          {Array.isArray(order.items) && order.items.map((item, i) => (
                            <div key={i} className="flex items-center justify-between text-sm bg-gray-50 rounded-lg p-2.5">
                              <div>
                                <p className="font-medium text-gray-900">{item.name}</p>
                                <p className="text-xs text-gray-400">{item.weight} × {item.quantity}</p>
                              </div>
                              <p className="font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString()}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Status Update */}
                    <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                      <label className="text-sm font-medium text-gray-600">Update Status:</label>
                      <div className="flex gap-2">
                        {['Pending', 'Shipped', 'Delivered'].map(status => {
                          const isActive = order.status === status;
                          return (
                            <button
                              key={status}
                              onClick={(e) => { e.stopPropagation(); handleStatusChange(order.id, status); }}
                              disabled={isActive || updatingId === order.id}
                              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                                isActive
                                  ? `${statusConfig[status].color} border`
                                  : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                              } disabled:opacity-50 disabled:cursor-not-allowed`}
                            >
                              {updatingId === order.id ? '...' : status}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
