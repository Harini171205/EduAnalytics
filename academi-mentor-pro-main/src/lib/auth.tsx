import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import api from "./api"; // Axios instance

export type Role = "student" | "faculty" | "admin" | "Student" | "Faculty" | "Admin";

interface AuthState {
  user: any | null;
  role: Role | null;
  loading: boolean;
  refresh: () => Promise<void>;
  // Maintaining session signature loosely so old components don't instantly break while migrating
  session: { user: any | null } | null;
}

const AuthCtx = createContext<AuthState>({
  user: null, role: null, loading: true, session: null, refresh: async () => { },
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any | null>(null);
  const [role, setRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = async () => {
    try {
      const { data } = await api.get('/auth/me');
      if (data && data.success) {
        setUser(data.user);
        setRole(data.user.role.toLowerCase());
        localStorage.setItem('user', JSON.stringify(data.user));
      } else {
        setUser(null);
        setRole(null);
      }
    } catch {
      setUser(null);
      setRole(null);
    }
  };

  useEffect(() => {
    const init = async () => {
      const token = localStorage.getItem('token');
      const cachedUser = localStorage.getItem('user');
      if (token && cachedUser) {
        try {
          const ud = JSON.parse(cachedUser);
          setUser(ud);
          setRole(ud.role.toLowerCase());
        } catch { }
      }
      if (token) {
        await refresh();
      }
      setLoading(false);
    };
    init();

    const handleUnauthorized = () => {
      setUser(null);
      setRole(null);
    };
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, []);

  return (
    <AuthCtx.Provider value={{ session: { user }, user, role, loading, refresh }}>
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () => useContext(AuthCtx);
