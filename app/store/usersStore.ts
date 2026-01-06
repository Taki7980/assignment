'use client';

import { create } from 'zustand';
import { User } from '@/app/types/user';

interface UserDetail extends User {
  // UserDetail is the same as User, kept for backward compatibility
}

interface UsersState {
  users: User[];
  currentUser: UserDetail | null;
  total: number;
  isLoading: boolean;
  error: string | null;
  cache: Record<string, { data: any; timestamp: number }>;
  fetchUsers: (limit: number, skip: number) => Promise<void>;
  searchUsers: (query: string) => Promise<void>;
  fetchUserById: (id: number) => Promise<void>;
}

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

// Caching Strategy:
// We use client-side caching to avoid unnecessary API calls and improve performance.
// Cache is stored in Zustand state with a TTL (Time To Live) of 5 minutes.
// This reduces server load and provides faster response times for recently viewed data.
// Cache keys are based on query parameters (limit, skip) to ensure data consistency.

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  currentUser: null,
  total: 0,
  isLoading: false,
  error: null,
  cache: {},

  fetchUsers: async (limit: number, skip: number) => {
    const cacheKey = `users-${limit}-${skip}`;
    const cached = get().cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      set({ users: cached.data.users, total: cached.data.total });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
      );
      const data = await response.json();

      set((state) => ({
        cache: { ...state.cache, [cacheKey]: { data, timestamp: Date.now() } },
        users: data.users,
        total: data.total,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch users',
        isLoading: false,
      });
    }
  },

  searchUsers: async (query: string) => {
    if (!query.trim()) return;

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(
        `https://dummyjson.com/users/search?q=${encodeURIComponent(query)}`
      );
      const data = await response.json();

      set({
        users: data.users,
        total: data.total,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to search users',
        isLoading: false,
      });
    }
  },

  fetchUserById: async (id: number) => {
    const cacheKey = `user-${id}`;
    const cached = get().cache[cacheKey];

    if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
      set({ currentUser: cached.data });
      return;
    }

    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`https://dummyjson.com/users/${id}`);
      const data = await response.json();

      set((state) => ({
        cache: { ...state.cache, [cacheKey]: { data, timestamp: Date.now() } },
        currentUser: data,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch user',
        isLoading: false,
      });
    }
  },
}));
