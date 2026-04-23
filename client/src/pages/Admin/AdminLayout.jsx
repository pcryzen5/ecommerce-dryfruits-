/**
 * Admin Layout - Sidebar navigation with content area
 */
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingBag, LogOut,
  Leaf, Menu, X, ChevronLeft
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import logo from '../../assets/logo.png';

const navItems = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/products', label: 'Products', icon: Package },
  { path: '/admin/orders', label: 'Orders', icon: ShoppingBag },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-forest-950 text-white shrink-0 fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
          <div className="w-10 h-10 overflow-hidden flex items-center justify-center">
            <img src={logo} alt="Nature's Choice Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-bold text-cream-200">Admin Panel</h2>
            <p className="text-[10px] text-forest-400">Nature&apos;s Choice</p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                isActive
                  ? 'bg-forest-800 text-cream-200 shadow-lg'
                  : 'text-forest-300 hover:bg-forest-900 hover:text-cream-200'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* User Info + Logout */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-9 h-9 bg-forest-700 rounded-full flex items-center justify-center text-sm font-bold text-cream-200">
              {user?.name?.charAt(0) || 'A'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-cream-200 truncate">{user?.name || 'Admin'}</p>
              <p className="text-xs text-forest-400 truncate">{user?.email}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
          <NavLink
            to="/"
            className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-forest-400 hover:bg-forest-900 rounded-xl transition-all mt-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Store
          </NavLink>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-forest-950 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => setSidebarOpen(true)} className="p-2 hover:bg-forest-800 rounded-lg cursor-pointer">
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-heading font-bold text-cream-200">Admin Panel</span>
        </div>
        <button onClick={handleLogout} className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg cursor-pointer">
          <LogOut className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/50" onClick={() => setSidebarOpen(false)}></div>
          <aside className="absolute left-0 top-0 h-full w-64 bg-forest-950 text-white p-4 animate-slide-in-right">
            <div className="flex items-center justify-between mb-6">
              <span className="font-heading font-bold text-cream-200">Menu</span>
              <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-forest-800 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {navItems.map(item => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive ? 'bg-forest-800 text-cream-200' : 'text-forest-300 hover:bg-forest-900'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 pt-4 border-t border-white/10">
              <NavLink to="/" onClick={() => setSidebarOpen(false)} className="flex items-center gap-2 px-4 py-3 text-sm text-forest-400 hover:bg-forest-900 rounded-xl">
                <ChevronLeft className="w-4 h-4" /> Back to Store
              </NavLink>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 min-h-screen">
        <div className="p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
