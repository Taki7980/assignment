'use client';

/**
 * Why Zustand was chosen for state management:
 * 
 * 1. Simplicity: Zustand has a minimal API with less boilerplate compared to Redux.
 *    It's easier to learn and use, making the codebase more maintainable.
 * 
 * 2. Small Footprint: Zustand is lightweight (~1KB gzipped) compared to Redux (~10KB+),
 *    resulting in better performance and faster load times.
 * 
 * 3. Built-in Async Actions: Zustand handles async operations naturally without
 *    requiring middleware like Redux Thunk or Redux Saga.
 * 
 * 4. Better for Small-Medium Apps: For this admin dashboard, Zustand provides
 *    all the state management features we need without the complexity of Redux.
 *    Redux is better suited for very large applications with complex state logic.
 * 
 * 5. TypeScript Support: Excellent TypeScript support out of the box with minimal
 *    type definitions needed.
 * 
 * 6. Persistence: Built-in middleware for localStorage persistence makes it easy
 *    to persist authentication state across page refreshes.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
}

interface AuthState {
  token: string | null;
  user: User | null;
  isLoading: boolean;
  error: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
  setToken: (token: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isLoading: false,
      error: null,

      login: async (username: string, password: string) => {
        set({ isLoading: true, error: null });
        try {
          const response = await fetch('https://dummyjson.com/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, expiresInMins: 60 }),
          });

          if (!response.ok) throw new Error('Login failed');

          const data = await response.json();
          set({
            token: data.token,
            user: {
              id: data.id,
              username: data.username,
              email: data.email,
              firstName: data.firstName,
              lastName: data.lastName,
              gender: data.gender,
              image: data.image,
            },
            isLoading: false,
          });
        } catch (error) {
          set({
            error: error instanceof Error ? error.message : 'Login failed',
            isLoading: false,
          });
          throw error;
        }
      },

      logout: () => {
        set({ token: null, user: null, error: null });
      },

      setToken: async (token: string) => {
        set({ token });
        // Optionally fetch user data if we have a token but no user
        // This is handled by NextAuth session in our case
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
