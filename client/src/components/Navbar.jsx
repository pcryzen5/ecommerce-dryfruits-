/**
 * Navbar Component - Main navigation with search, cart, and mobile menu
 */
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Search, ShoppingCart, Menu, X, ChevronDown,
  Leaf, User, LogOut, LayoutDashboard, LogIn
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';

const categories = [
  'Almonds', 'Walnuts', 'Cashews', 'Dates',
  'Pistachios', 'Raisins', 'Seeds', 'Dried Fruits',
  'Mixed Nuts', 'Exotic Mixes', 'Herbal'
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const categoryRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, cartCount, cartTotal, removeFromCart, updateQuantity } = useCart();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setCategoryOpen(false);
    setCartOpen(false);
  }, [location]);

  // Close category dropdown on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/shop', label: 'Shop' },
    { path: '/herbal', label: 'Herbal' },
    { path: '/track-order', label: 'Track Order' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'glass shadow-lg py-2'
            : 'bg-white/70 backdrop-blur-sm py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0 group">
              <div className="w-12 h-12 overflow-hidden flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
                <img src={logo} alt="Nature's Choice Logo" className="w-full h-full object-contain" />
              </div>
              <div className="hidden sm:block">
                <h1 className="font-heading text-xl font-bold text-forest-800 leading-tight">
                  Nature&apos;s Choice
                </h1>
                <p className="text-[10px] text-wood-500 -mt-0.5 font-medium tracking-wider uppercase">
                  Premium Dryfruits
                </p>
              </div>
            </Link>

            {/* Search Bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search almonds, cashews, dates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-cream-100 border border-cream-300 rounded-xl text-sm outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-200 transition-all duration-300 placeholder-gray-400"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              </div>
            </form>

            {/* Nav Links - Desktop */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                    location.pathname === link.path
                      ? 'text-forest-800 bg-forest-50'
                      : 'text-gray-600 hover:text-forest-800 hover:bg-forest-50/50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              {/* Category Dropdown */}
              <div ref={categoryRef} className="relative">
                <button
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-forest-800 hover:bg-forest-50/50 transition-all duration-300 cursor-pointer"
                >
                  Categories
                  <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${categoryOpen ? 'rotate-180' : ''}`} />
                </button>
                {categoryOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-cream-200 py-2 animate-fade-in-up z-50">
                    {categories.map(cat => (
                      <Link
                        key={cat}
                        to={`/shop?category=${encodeURIComponent(cat)}`}
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-forest-50 hover:text-forest-800 transition-colors"
                        onClick={() => setCategoryOpen(false)}
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              {/* User / Auth Links */}
              {isAuthenticated && isAdmin ? (
                // Admin: Dashboard + Logout
                <div className="hidden sm:flex items-center gap-1">
                  <Link
                    to="/admin/dashboard"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-forest-700 hover:bg-forest-50 transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="hidden xl:inline">Dashboard</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : isAuthenticated ? (
                // Customer: Name + Logout
                <div className="hidden sm:flex items-center gap-1">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-forest-50 rounded-lg">
                    <User className="w-4 h-4 text-forest-700" />
                    <span className="text-sm font-semibold text-forest-800 max-w-[100px] truncate">
                      {user?.name?.split(' ')[0]}
                    </span>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 px-2 py-2 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition-all cursor-pointer"
                    title="Logout"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                // Guest: Login + Sign Up
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/login"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-forest-800 hover:bg-forest-50/50 transition-all"
                  >
                    <User className="w-4 h-4" />
                    <span>Login</span>
                  </Link>
                  <Link
                    to="/signup"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold text-white bg-forest-800 hover:bg-forest-700 transition-all"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>Sign Up</span>
                  </Link>
                </div>
              )}

              {/* Cart Button */}
              <button
                onClick={() => setCartOpen(!cartOpen)}
                className="relative p-2.5 rounded-xl hover:bg-forest-50 transition-all duration-300 group cursor-pointer"
              >
                <ShoppingCart className="w-5 h-5 text-forest-800 group-hover:scale-110 transition-transform" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-bounce-in">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 rounded-xl hover:bg-forest-50 transition-all cursor-pointer"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden mt-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search dry fruits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-cream-100 border border-cream-300 rounded-xl text-sm outline-none focus:border-forest-600 transition-all placeholder-gray-400"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            </div>
          </form>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden mt-2 border-t border-cream-200 pb-4 px-4 animate-fade-in">
            <div className="pt-3 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    location.pathname === link.path
                      ? 'text-forest-800 bg-forest-50'
                      : 'text-gray-600 hover:bg-forest-50'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-cream-200 mt-2">
                <p className="px-4 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">Categories</p>
                {categories.map(cat => (
                  <Link
                    key={cat}
                    to={`/shop?category=${encodeURIComponent(cat)}`}
                    className="block px-4 py-2 text-sm text-gray-600 hover:bg-forest-50 rounded-lg"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
              <div className="pt-2 border-t border-cream-200 mt-2">
                {isAuthenticated && isAdmin ? (
                  <>
                    <Link to="/admin/dashboard" className="block px-4 py-2.5 rounded-lg text-sm font-medium text-forest-700 hover:bg-forest-50">
                      Dashboard
                    </Link>
                    <button onClick={logout} className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 cursor-pointer">
                      Logout
                    </button>
                  </>
                ) : isAuthenticated ? (
                  <>
                    <div className="px-4 py-2.5 text-sm font-semibold text-forest-800">
                      Hi, {user?.name?.split(' ')[0]} 👋
                    </div>
                    <button onClick={logout} className="block w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 cursor-pointer">
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link to="/login" className="block px-4 py-2.5 rounded-lg text-sm font-medium text-gray-600 hover:bg-forest-50">
                      Login
                    </Link>
                    <Link to="/signup" className="block px-4 py-2.5 rounded-lg text-sm font-semibold text-forest-800 hover:bg-forest-50">
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Cart Sidebar Overlay */}
      {cartOpen && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-black/40" onClick={() => setCartOpen(false)}></div>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl animate-slide-in-right flex flex-col">
            {/* Cart Header */}
            <div className="flex items-center justify-between p-5 border-b border-cream-200">
              <h3 className="font-heading text-xl font-bold text-forest-800">
                Your Cart ({cartCount})
              </h3>
              <button onClick={() => setCartOpen(false)} className="p-2 hover:bg-gray-100 rounded-lg cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 font-medium">Your cart is empty</p>
                  <p className="text-sm text-gray-400 mt-1">Browse our products and add some goodies!</p>
                  <button
                    onClick={() => { setCartOpen(false); navigate('/shop'); }}
                    className="mt-4 px-6 py-2 bg-forest-800 text-white rounded-xl text-sm font-medium hover:bg-forest-700 transition-all cursor-pointer"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                cartItems.map((item, index) => (
                  <div key={`${item.productId}-${item.weight}`} className="flex gap-3 bg-cream-50 rounded-xl p-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-forest-800 truncate">{item.name}</h4>
                      <p className="text-xs text-gray-500">{item.weight}</p>
                      <p className="text-sm font-bold text-forest-700 mt-1">₹{item.price}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <button
                        onClick={() => removeFromCart(item.productId, item.weight)}
                        className="text-red-400 hover:text-red-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQuantity(item.productId, item.weight, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center bg-white rounded text-sm font-bold border hover:bg-gray-50 cursor-pointer"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.productId, item.weight, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center bg-white rounded text-sm font-bold border hover:bg-gray-50 cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="p-5 border-t border-cream-200 space-y-3">
                <div className="flex justify-between text-lg font-bold">
                  <span className="text-forest-800">Total:</span>
                  <span className="text-forest-700">₹{cartTotal.toLocaleString()}</span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); navigate('/checkout'); }}
                  className="w-full py-3 bg-gradient-to-r from-forest-800 to-forest-700 text-white rounded-xl font-semibold hover:shadow-lg transition-all duration-300 cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Spacer for fixed navbar */}
      <div className="h-[72px] md:h-[76px]"></div>
    </>
  );
}
