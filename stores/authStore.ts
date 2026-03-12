import { create } from "zustand";
import { createMMKV } from "react-native-mmkv";

const mmkv = createMMKV();

interface AuthState {
  userId: string | null;
  email: string | null;
  isAuthenticated: boolean;
  hasOnboarded: boolean;
  setUser: (userId: string | null, email: string | null) => void;
  setOnboarded: (value: boolean) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  userId: null,
  email: null,
  isAuthenticated: false,
  hasOnboarded: mmkv.getBoolean("hasOnboarded") ?? false,
  setUser: (userId, email) =>
    set({
      userId,
      email,
      isAuthenticated: userId !== null,
    }),
  setOnboarded: (value) => {
    mmkv.set("hasOnboarded", value);
    set({ hasOnboarded: value });
  },
  reset: () => {
    mmkv.remove("hasOnboarded");
    set({
      userId: null,
      email: null,
      isAuthenticated: false,
      hasOnboarded: false,
    });
  },
}));
