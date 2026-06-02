import { create } from 'zustand';
import { User } from '../types';

interface AuthState {
  user: Omit<User, 'password'> | null;
  token: string | null;
  refreshToken: string | null;
  darkMode: boolean;
  setAuth: (user: Omit<User, 'password'>, token: string, refreshToken: string) => void;
  updateUser: (name: string, email: string) => void;
  logout: () => void;
  toggleDarkMode: () => void;
  initialize: () => void;
}

export const useStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  refreshToken: null,
  darkMode: false,

  setAuth: (user, token, refreshToken) => {
    localStorage.setItem('et_user', JSON.stringify(user));
    localStorage.setItem('et_token', token);
    localStorage.setItem('et_refresh_token', refreshToken);
    set({ user, token, refreshToken });
  },

  updateUser: (name, email) => {
    set((state) => {
      if (!state.user) return state;
      const updatedUser = { ...state.user, name, email };
      localStorage.setItem('et_user', JSON.stringify(updatedUser));
      return { user: updatedUser };
    });
  },

  logout: () => {
    localStorage.removeItem('et_user');
    localStorage.removeItem('et_token');
    localStorage.removeItem('et_refresh_token');
    set({ user: null, token: null, refreshToken: null });
  },

  toggleDarkMode: () => {
    set((state) => {
      const mode = !state.darkMode;
      localStorage.setItem('et_dark_mode', String(mode));
      const root = window.document.documentElement;
      if (mode) {
        root.classList.add('dark');
      } else {
        root.classList.remove('dark');
      }
      return { darkMode: mode };
    });
  },

  initialize: () => {
    const savedUser = localStorage.getItem('et_user');
    const savedToken = localStorage.getItem('et_token');
    const savedRefresh = localStorage.getItem('et_refresh_token');
    const savedDark = localStorage.getItem('et_dark_mode');

    const prefersDark = savedDark === 'true' || 
      (!savedDark && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const root = window.document.documentElement;
    if (prefersDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    set({
      user: savedUser ? JSON.parse(savedUser) : null,
      token: savedToken || null,
      refreshToken: savedRefresh || null,
      darkMode: prefersDark,
    });
  },
}));
