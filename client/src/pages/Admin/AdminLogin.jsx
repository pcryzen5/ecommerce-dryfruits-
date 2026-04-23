/**
 * Admin Login Page
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Leaf, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import logo from '../../assets/logo.png';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();

  // Redirect if already logged in
  if (isAuthenticated) {
    navigate('/admin/dashboard', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login(email, password);
    if (result.success) {
      navigate('/admin/dashboard');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-forest-900 via-forest-800 to-forest-950 px-4">
      {/* Decorative */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-cream-400/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-48 h-48 bg-forest-400/10 rounded-full blur-3xl"></div>

      <div className="w-full max-w-md relative">
        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 animate-fade-in-up">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm overflow-hidden p-1 shadow-lg">
              <img src={logo} alt="Nature's Choice Logo" className="w-full h-full object-contain" />
            </div>
            <h1 className="font-heading text-2xl font-bold text-forest-900">Admin Login</h1>
            <p className="text-gray-500 text-sm mt-1">Sign in to manage Nature&apos;s Choice</p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium animate-fade-in">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-forest-800 mb-1.5">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@dryfruitswala.com"
                  required
                  className="w-full pl-10 pr-4 py-3 bg-cream-50 border-2 border-cream-300 rounded-xl outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-200 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-forest-800 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-10 pr-12 py-3 bg-cream-50 border-2 border-cream-300 rounded-xl outline-none focus:border-forest-600 focus:ring-2 focus:ring-forest-200 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" size="lg" loading={loading} className="w-full">
              Sign In
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-3 bg-cream-100 rounded-xl text-center">
            <p className="text-xs text-gray-500">
              <span className="font-semibold">Demo:</span> admin@natureschoice.com / admin123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
