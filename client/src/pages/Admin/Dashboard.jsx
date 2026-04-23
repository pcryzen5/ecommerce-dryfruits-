/**
 * Admin Dashboard - Stats overview and recent orders
 */
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign, ShoppingBag, Package, AlertTriangle,
  ArrowUpRight, Plus, Eye, TrendingUp
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext';

export default function Dashboard() {
  const { orders, stats, fetchOrders, fetchStats, loading } = useOrders();

  useEffect(() => {
    fetchStats();
    fetchOrders();
  }, [fetchStats, fetchOrders]);

  const statCards = [
    {
      title: 'Total Revenue',
      value: stats ? `₹${stats.totalSales?.toLocaleString()}` : '...',
      icon: DollarSign,
      change: '+12.5%',
      color: 'from-green-500 to-emerald-600',
      iconBg: 'bg-green-100 text-green-600',
    },
    {
      title: 'Active Orders',
      value: stats?.activeOrders ?? '...',
      icon: ShoppingBag,
      change: stats?.activeOrders > 0 ? 'Needs attention' : 'All clear',
      color: 'from-blue-500 to-indigo-600',
      iconBg: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Total Products',
      value: stats?.totalProducts ?? '...',
      icon: Package,
      change: 'In catalog',
      color: 'from-purple-500 to-pink-600',
      iconBg: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Low Stock Alerts',
      value: stats?.lowStock ?? '...',
      icon: AlertTriangle,
      change: stats?.lowStock > 0 ? 'Restock needed' : 'All good',
      color: 'from-amber-500 to-orange-600',
      iconBg: 'bg-amber-100 text-amber-600',
    },
  ];

  const recentOrders = orders.slice(0, 5);

  const statusColors = {
    Pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    Shipped: 'bg-blue-100 text-blue-700 border-blue-200',
    Delivered: 'bg-green-100 text-green-700 border-green-200',
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here&apos;s what&apos;s happening with your store.</p>
        </div>
        <Link
          to="/admin/products"
          className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-forest-800 text-white rounded-xl font-semibold hover:bg-forest-700 transition-all shadow-lg"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">
        {statCards.map(card => (
          <div key={card.title} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-gray-500 font-medium">{card.title}</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {card.change}
                </p>
              </div>
              <div className={`w-12 h-12 ${card.iconBg} rounded-xl flex items-center justify-center`}>
                <card.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Link to="/admin/products" className="flex items-center gap-3 p-4 bg-forest-50 rounded-xl border border-forest-200 hover:bg-forest-100 transition-all group">
          <Package className="w-8 h-8 text-forest-600" />
          <div>
            <p className="font-semibold text-forest-800">Manage Products</p>
            <p className="text-xs text-gray-500">Add, edit, delete products</p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-forest-600 ml-auto group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
        <Link to="/admin/orders" className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl border border-blue-200 hover:bg-blue-100 transition-all group">
          <ShoppingBag className="w-8 h-8 text-blue-600" />
          <div>
            <p className="font-semibold text-blue-800">View Orders</p>
            <p className="text-xs text-gray-500">Track and manage orders</p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-blue-600 ml-auto group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
        <Link to="/" className="flex items-center gap-3 p-4 bg-cream-100 rounded-xl border border-cream-300 hover:bg-cream-200 transition-all group">
          <Eye className="w-8 h-8 text-wood-600" />
          <div>
            <p className="font-semibold text-wood-800">View Store</p>
            <p className="text-xs text-gray-500">See customer view</p>
          </div>
          <ArrowUpRight className="w-4 h-4 text-wood-600 ml-auto group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h2 className="font-heading text-xl font-bold text-gray-900">Recent Orders</h2>
          <Link to="/admin/orders" className="text-sm text-forest-700 font-medium hover:text-forest-500 transition-colors flex items-center gap-1">
            View All <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-400">Loading orders...</div>
        ) : recentOrders.length === 0 ? (
          <div className="p-8 text-center text-gray-400">No orders yet</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">#{order.id}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-medium text-gray-900">{order.customerName}</p>
                      <p className="text-xs text-gray-500">{order.customerEmail}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {Array.isArray(order.items) ? order.items.length : '—'} item(s)
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">₹{order.total?.toLocaleString()}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
