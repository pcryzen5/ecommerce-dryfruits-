/**
 * AuthContext - Manages authentication state for both customers and admin
 * Handles login, register, logout, and token persistence
 */
import { createContext, useContext, useState, useEffect } from 'react';
import { loginUser as apiLogin, registerUser as apiRegister, getMe } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('dw_token'));
  const [loading, setLoading] = useState(true);

  // Check existing token on mount
  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const res = await getMe();
          setUser(res.data);
        } catch (err) {
          // Token invalid - clear it
          localStorage.removeItem('dw_token');
          localStorage.removeItem('dw_user');
          setToken(null);
          setUser(null);
        }
      }
      setLoading(false);
    };
    checkAuth();
  }, [token]);

  /**
   * Login with email and password
   */
  const login = async (email, password) => {
    try {
      const res = await apiLogin(email, password);
      const { token: newToken, user: userData } = res.data;
      localStorage.setItem('dw_token', newToken);
      localStorage.setItem('dw_user', JSON.stringify(userData));
      setToken(newToken);
      setUser(userData);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Login failed. Please try again.',
      };
    }
  };

  /**
   * Register a new customer account
   */
  const register = async (userData) => {
    try {
      const res = await apiRegister(userData);
      const { token: newToken, user: newUser } = res.data;
      localStorage.setItem('dw_token', newToken);
      localStorage.setItem('dw_user', JSON.stringify(newUser));
      setToken(newToken);
      setUser(newUser);
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Registration failed. Please try again.',
      };
    }
  };

  /**
   * Logout - clear token and user data
   */
  const logout = () => {
    localStorage.removeItem('dw_token');
    localStorage.removeItem('dw_user');
    setToken(null);
    setUser(null);
  };

  const value = {
    user,
    token,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'admin',
    loading,
    login,
    register,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;

