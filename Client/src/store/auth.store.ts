
import { create } from "zustand";
import type { AuthUser } from "../types/auth";

interface AuthState {
  user: AuthUser | null;
  isLoggingOut: boolean;
  setUser: (user: AuthUser) => void;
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
