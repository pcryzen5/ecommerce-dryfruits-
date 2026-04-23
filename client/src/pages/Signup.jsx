/**
 * Signup Page - Customer registration with full profile
 */
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Leaf, User, Mail, Lock, Phone, MapPin,
  Loader2, Eye, EyeOff, LogIn, CheckCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    address: '',
    whatsapp: '',
  });
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const handleChange = (e) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    // Clear field error on change
    if (errors[e.target.name]) setErrors(p => ({ ...p, [e.target.name]: '' }));
  };

  const validate = () => {
    const err = {};
    if (!form.name.trim()) err.name = 'Full name is required';
    if (!form.email.trim()) err.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = 'Enter a valid email';
    if (!form.password) err.password = 'Password is required';
    else if (form.password.length < 6) err.password = 'Password must be at least 6 characters';
    if (!form.confirmPassword) err.confirmPassword = 'Please confirm your password';
    else if (form.password !== form.confirmPassword) err.confirmPassword = 'Passwords do not match';
    if (!form.whatsapp.trim()) err.whatsapp = 'WhatsApp number is required';
    else if (!/^\+?[\d\s\-]{10,15}$/.test(form.whatsapp.trim())) err.whatsapp = 'Enter a valid phone number';
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;
    setLoading(true);
    const result = await register({
      name: form.name.trim(),
      email: form.email.trim(),
      password: form.password,
      address: form.address.trim(),
      whatsapp: form.whatsapp.trim(),
    });
    setLoading(false);
    if (result.success) {
      navigate('/', { replace: true });
    } else {
      setApiError(result.message);
    }
  };

  const Field = ({ id, label, name, type = 'text', placeholder, icon: Icon, error, children, ...rest }) => (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-forest-800 mb-1.5">{label}</label>
      <div className="relative">
        <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
        <input
          id={id}
          name={name}
          type={type}
          placeholder={placeholder}
          value={form[name]}
          onChange={handleChange}
          className={`w-full pl-10 pr-4 py-3 bg-cream-50 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-forest-100 transition-all placeholder-gray-400 ${
            error ? 'border-red-300 focus:border-red-400' : 'border-cream-200 focus:border-forest-500'
          }`}
          {...rest}
        />
        {children}
      </div>
      {error && <p className="text-xs text-red-500 mt-1 ml-1">{error}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-forest-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-cream-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-forest-800 to-forest-950 px-8 py-10 text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm overflow-hidden p-1">
              <img src={logo} alt="Nature's Choice Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-white">Join Nature&apos;s Choice</h1>
            <p className="text-forest-200 text-sm mt-1">Start your journey to premium health</p>
          </div>

          {/* Form */}
          <div className="px-8 py-8">
            {apiError && (
              <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-medium flex items-center gap-2">
                <span className="text-red-500">⚠</span> {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <Field id="signup-name" label="Full Name" name="name" placeholder="Rahul Sharma" icon={User} error={errors.name} autoComplete="name" />

              {/* Email */}
              <Field id="signup-email" label="Email Address" name="email" type="email" placeholder="you@example.com" icon={Mail} error={errors.email} autoComplete="email" />

              {/* Password */}
              <div>
                <label htmlFor="signup-password" className="block text-sm font-semibold text-forest-800 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="signup-password"
                    name="password"
                    type={showPass ? 'text' : 'password'}
                    placeholder="Min. 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                    className={`w-full pl-10 pr-11 py-3 bg-cream-50 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-forest-100 transition-all placeholder-gray-400 ${errors.password ? 'border-red-300 focus:border-red-400' : 'border-cream-200 focus:border-forest-500'}`}
                  />
                  <button type="button" onClick={() => setShowPass(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-500 mt-1 ml-1">{errors.password}</p>}
              </div>

              {/* Confirm Password */}
              <div>
                <label htmlFor="signup-confirm" className="block text-sm font-semibold text-forest-800 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="signup-confirm"
                    name="confirmPassword"
                    type={showConfirm ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                    className={`w-full pl-10 pr-11 py-3 bg-cream-50 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-forest-100 transition-all placeholder-gray-400 ${errors.confirmPassword ? 'border-red-300 focus:border-red-400' : 'border-cream-200 focus:border-forest-500'}`}
                  />
                  <button type="button" onClick={() => setShowConfirm(p => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer">
                    {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  {form.confirmPassword && form.password === form.confirmPassword && (
                    <CheckCircle className="absolute right-8 top-1/2 -translate-y-1/2 w-4 h-4 text-green-500" />
                  )}
                </div>
                {errors.confirmPassword && <p className="text-xs text-red-500 mt-1 ml-1">{errors.confirmPassword}</p>}
              </div>

              {/* WhatsApp */}
              <div>
                <label htmlFor="signup-whatsapp" className="block text-sm font-semibold text-forest-800 mb-1.5">
                  WhatsApp Number <span className="text-gray-400 font-normal">(for order updates)</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <input
                    id="signup-whatsapp"
                    name="whatsapp"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.whatsapp}
                    onChange={handleChange}
                    className={`w-full pl-10 pr-4 py-3 bg-cream-50 border rounded-xl text-sm outline-none focus:ring-2 focus:ring-forest-100 transition-all placeholder-gray-400 ${errors.whatsapp ? 'border-red-300 focus:border-red-400' : 'border-cream-200 focus:border-forest-500'}`}
                  />
                </div>
                {errors.whatsapp && <p className="text-xs text-red-500 mt-1 ml-1">{errors.whatsapp}</p>}
              </div>

              {/* Address */}
              <div>
                <label htmlFor="signup-address" className="block text-sm font-semibold text-forest-800 mb-1.5">
                  Delivery Address <span className="text-gray-400 font-normal">(optional — saves time at checkout)</span>
                </label>
                <div className="relative">
                  <MapPin className="absolute left-3.5 top-4 w-4 h-4 text-gray-400 pointer-events-none" />
                  <textarea
                    id="signup-address"
                    name="address"
                    rows={3}
                    placeholder="Street, locality, city, pincode..."
                    value={form.address}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-sm outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100 transition-all placeholder-gray-400 resize-none"
                  />
                </div>
              </div>

              {/* Submit */}
              <button
                id="signup-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-forest-800 to-forest-700 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:from-forest-700 hover:to-forest-600 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer mt-2"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Creating Account...</>
                ) : (
                  <><LogIn className="w-4 h-4" /> Create Account</>
                )}
              </button>
            </form>

            {/* Sign in link */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-cream-200" />
              </div>
              <div className="relative flex justify-center text-xs text-gray-400 bg-white px-3">
                Already have an account?
              </div>
            </div>

            <Link
              to="/login"
              className="block w-full py-3 border-2 border-forest-200 text-forest-800 rounded-xl font-semibold text-sm text-center hover:bg-forest-50 hover:border-forest-400 transition-all duration-300"
            >
              Sign In Instead
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
