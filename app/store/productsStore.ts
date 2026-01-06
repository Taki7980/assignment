'use client';

import { create } from 'zustand';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface ProductsState {
  products: Product[];
  currentProduct: Product | null;
  total: number;
  categories: string[];
  isLoading: boolean;
  error: string | null;
  cache: Record<string, { data: any; timestamp: number }>;
  fetchProducts: (limit: number, skip: number) => Promise<void>;
  searchProducts: (query: string) => Promise<void>;
  fetchByCategory: (category: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchProductById: (id: number) => Promise<void>;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes


export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  currentProduct: null,
  total: 0,
  categories: [],
  isLoading: false,
  error: null,
  cache: {},

  fetchProducts: async (limit: number, skip: number) => {
    const cacheKey = `products-${limit}-${skip}`;
    const cached = get().cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      set({ products: cached.data.products, total: cached.data.total });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
      );
      const data = await response.json();

      set((state) => ({
        cache: { ...state.cache, [cacheKey]: { data, timestamp: Date.now() } },
        products: data.products,
        total: data.total,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch products',
        isLoading: false,
      });
    }
  },

  searchProducts: async (query: string) => {
    if (!query.trim()) return;

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      set({
        products: data.products,
        total: data.total,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to search products',
        isLoading: false,
      });
    }
  },

  fetchByCategory: async (category: string) => {
    const cacheKey = `products-category-${category}`;
    const cached = get().cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      set({ products: cached.data.products, total: cached.data.products.length });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/products/category/${category}`
      );
      const data = await response.json();

      set((state) => ({
        cache: { ...state.cache, [cacheKey]: { data, timestamp: Date.now() } },
        products: data.products,
        total: data.products.length,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch category',
        isLoading: false,
      });
    }
  },

  fetchCategories: async () => {
    try {
      const response = await fetch('https://dummyjson.com/products/categories');
      const categories = await response.json();
      // Handle both array of strings and array of objects with {slug, name, url}
      let categoryNames: string[] = [];
      if (Array.isArray(categories)) {
        categoryNames = categories.map((cat) => 
          typeof cat === 'string' ? cat : (cat.name || cat.slug || String(cat))
        );
      }
      // Ensure categories are unique and filter out any duplicates
      const uniqueCategories = [...new Set(categoryNames)];
      set({ categories: uniqueCategories });
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  },

  fetchProductById: async (id: number) => {
    const cacheKey = `product-${id}`;
    const cached = get().cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      set({ currentProduct: cached.data });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      const data = await response.json();

      set((state) => ({
        cache: { ...state.cache, [cacheKey]: { data, timestamp: Date.now() } },
        currentProduct: data,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch product',
        isLoading: false,
      });
    }
  },
}));
