/**
 * Login Page - Customer login with email and password
 */
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Leaf, Mail, Lock, Loader2, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import logo from '../assets/logo.png';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    const result = await login(form.email, form.password);
    setLoading(false);
    if (result.success) {
      navigate(from, { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream-50 via-white to-forest-50 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl border border-cream-100 overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-forest-800 to-forest-950 px-8 py-10 text-center">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm overflow-hidden p-1">
              <img src={logo} alt="Nature's Choice Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-white">Welcome Back</h1>
            <p className="text-forest-200 text-sm mt-1">Sign in to your Nature&apos;s Choice account</p>
          </div>

          {/* Form */}
          <div className="px-8 py-8">
            {error && (
              <div className="mb-5 px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm font-medium flex items-center gap-2">
                <span className="text-red-500">⚠</span> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-forest-800 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="login-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 bg-cream-50 border border-cream-200 rounded-xl text-sm outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100 transition-all placeholder-gray-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-semibold text-forest-800 mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="login-password"
                    type={showPass ? 'text' : 'password'}
                    name="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full pl-10 pr-11 py-3 bg-cream-50 border border-cream-200 rounded-xl text-sm outline-none focus:border-forest-500 focus:ring-2 focus:ring-forest-100 transition-all placeholder-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(p => !p)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                id="login-submit"
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-forest-800 to-forest-700 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:from-forest-700 hover:to-forest-600 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer mt-2"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Signing in...</>
                ) : (
                  <><LogIn className="w-4 h-4" /> Sign In</>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-cream-200" />
              </div>
              <div className="relative flex justify-center text-xs text-gray-400 bg-white px-3">
                New to Nature&apos;s Choice?
              </div>
            </div>

            {/* Sign up link */}
            <Link
              to="/signup"
              className="block w-full py-3 border-2 border-forest-200 text-forest-800 rounded-xl font-semibold text-sm text-center hover:bg-forest-50 hover:border-forest-400 transition-all duration-300"
            >
              Create an Account
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Admin?{' '}
          <Link to="/admin/login" className="text-forest-600 hover:text-forest-800 font-medium">
            Admin Login →
          </Link>
        </p>
      </div>
    </div>
  );
}
