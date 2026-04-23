/**
 * ProductContext - Manages product catalog state
 * Fetches from API and provides CRUD for admin
 */
import { createContext, useContext, useState, useCallback } from 'react';
import {
  getProducts as apiGetProducts,
  getProduct as apiGetProduct,
  createProduct as apiCreateProduct,
  updateProduct as apiUpdateProduct,
  deleteProduct as apiDeleteProduct,
} from '../services/api';

const ProductContext = createContext(null);

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetch all products with optional filters
   */
  const fetchProducts = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiGetProducts(params);
      setProducts(res.data);
      return res.data;
    } catch (err) {
      setError('Failed to load products.');
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Fetch single product by ID
   */
  const fetchProduct = useCallback(async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await apiGetProduct(id);
      setCurrentProduct(res.data);
      return res.data;
    } catch (err) {
      setError('Product not found.');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Create a new product (Admin)
   */
  const createProduct = useCallback(async (formData) => {
    try {
      const res = await apiCreateProduct(formData);
      setProducts(prev => [res.data, ...prev]);
      return { success: true, product: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to create product.',
      };
    }
  }, []);

  /**
   * Update a product (Admin)
   */
  const updateProduct = useCallback(async (id, formData) => {
    try {
      const res = await apiUpdateProduct(id, formData);
      setProducts(prev => prev.map(p => p.id === id ? res.data : p));
      return { success: true, product: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to update product.',
      };
    }
  }, []);

  /**
   * Delete a product (Admin)
   */
  const removeProduct = useCallback(async (id) => {
    try {
      await apiDeleteProduct(id);
      setProducts(prev => prev.filter(p => p.id !== id));
      return { success: true };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || 'Failed to delete product.',
      };
    }
  }, []);

  const value = {
    products,
    currentProduct,
    loading,
    error,
    fetchProducts,
    fetchProduct,
    createProduct,
    updateProduct,
    removeProduct,
  };

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export default ProductContext;
