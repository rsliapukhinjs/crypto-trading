import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  user: { email: string } | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
};

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      login: (email: string, password: string) => {
        // Demo validation - hardcoded credentials
        if (email === "demo@crypto.app" && password === "demo123") {
          set({ user: { email }, isLoggedIn: true });
          return true;
        }
        return false;
      },
      logout: () => {
        set({ user: null, isLoggedIn: false });
      },
    }),
    {
      name: "auth-storage",
    },
  ),
);

export default useAuthStore;
