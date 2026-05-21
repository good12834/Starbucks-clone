import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/productService';
import { PRODUCTS, CATEGORIES } from '../data';

export function useProducts(initialCategory = 'All', initialSearch = '') {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState(['All']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [productsData, categoriesData] = await Promise.all([
          productService.getProducts(),
          productService.getCategories(),
        ]);
        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        // Fallback to mock data
        setProducts(PRODUCTS);
        setCategories(CATEGORIES);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const filteredProducts = useCallback(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      const q = search.toLowerCase();
      const matchesSearch = !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, search]);

  const refetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [productsData, categoriesData] = await Promise.all([
        productService.getProducts(),
        productService.getCategories(),
      ]);
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setProducts(PRODUCTS);
      setCategories(CATEGORIES);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    products: filteredProducts(),
    categories,
    loading,
    error,
    activeCategory,
    setActiveCategory,
    search,
    setSearch,
    refetch,
  };
}
