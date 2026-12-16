
import { create } from "zustand";
import type { User } from "../types/auth";

interface AuthState {
  user: User | null;
  isLoggingOut: boolean;
  setUser: (user: User) => void;
  clearUser: () => void;
  setLoggingOut: (value: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isLoggingOut: false,

  setUser: (user) => set({ user }),
  clearUser: () => set({ user: null }),
  setLoggingOut: (value) => set({ isLoggingOut: value }),
}));
