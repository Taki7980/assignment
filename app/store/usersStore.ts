'use client';

import { create } from 'zustand';
import { User } from '@/app/types/user';

interface UserDetail extends User {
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
  // TODO: add userList for filtered results
}

const CACHE_TTL = 5 * 60 * 1000; // cache for 5min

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

    console.log('Fetching users...');
    set({ isLoading: true, error: null });
    try {
      const res = await fetch(
        "https://dummyjson.com/users?limit=" + limit + "&skip=" + skip
      );
      const data = await res.json();

      set((state) => ({
        cache: { ...state.cache, [cacheKey]: { data, timestamp: Date.now() } },
        users: data.users,
        total: data.total,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error fetching users',
        isLoading: false,
      });
      // TODO: add error retry logic
    }
  },

  searchUsers: async (query: string) => {
    if (!query.trim()) return;

    set({ isLoading: true, error: null });
    try {
      fetch(`https://dummyjson.com/users/search?q=${encodeURIComponent(query)}`)
        .then(res => res.json())
        .then(data => {
          set({
            users: data.users,
            total: data.total,
            isLoading: false,
          });
        });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error searching users',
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
      const res = await fetch(`https://dummyjson.com/users/${id}`);
      const data = await res.json();

      set((state) => ({
        cache: { ...state.cache, [cacheKey]: { data, timestamp: Date.now() } },
        currentUser: data,
        isLoading: false,
      }));
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Error fetching user',
        isLoading: false,
      });
    }
  },
}));

