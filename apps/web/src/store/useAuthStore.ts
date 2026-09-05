import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';

interface User {
  id: string;
  email: string;
  name?: string;
  target_role?: string;
}

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,
      login: (accessToken, refreshToken) => {
        try {
          const decoded: any = jwtDecode(accessToken);
          const user = {
            id: decoded.sub,
            email: decoded.email,
            name: decoded.name,
            target_role: decoded.target_role,
          };
          set({ accessToken, refreshToken, user, isAuthenticated: true });
        } catch (e) {
          console.error("Failed to decode token", e);
        }
      },
      logout: () => {
        set({ user: null, accessToken: null, refreshToken: null, isAuthenticated: false });
      } }),
    {
      name: 'auth-storage' }
  )
);
