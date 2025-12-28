import { useState, useEffect } from 'react';
import { Product } from '../types';
import { productsAPI } from '../services/api';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load products from database
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productsAPI.getAll();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load products');
      console.error('Error loading products:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new product
  const addProduct = async (product: Omit<Product, 'id'>) => {
    try {
      console.log('🔄 Adding product via hook:', product);
      await productsAPI.create(product);
      console.log('✅ Product created, reloading products...');
      await loadProducts(); // Reload products
      console.log('✅ Products reloaded successfully');
    } catch (err) {
      console.error('❌ Error in addProduct hook:', err);
      setError(err instanceof Error ? err.message : 'Failed to add product');
      throw err;
    }
  };

  // Update product
  const updateProduct = async (id: string, product: Partial<Product>) => {
    try {
      await productsAPI.update(id, product);
      await loadProducts(); // Reload products
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update product');
      throw err;
    }
  };

  // Delete product
  const deleteProduct = async (id: string) => {
    try {
      await productsAPI.delete(id);
      await loadProducts(); // Reload products
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete product');
      throw err;
    }
  };

  // Load products on mount
  useEffect(() => {
    loadProducts();
  }, []);

  return {
    products,
    loading,
    error,
    addProduct,
    updateProduct,
    deleteProduct,
    refreshProducts: loadProducts,
  };
};