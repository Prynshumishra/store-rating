import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface AuthUser {
  id: string;
  role: string;
  name?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  setAuth: (token: string, role: string, id: string, name?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [user, setUser] = useState<AuthUser | null>(() => {
    const t = localStorage.getItem('token');
    const r = localStorage.getItem('role');
    const i = localStorage.getItem('userId');
    const n = localStorage.getItem('userName');
    return t && r && i ? { id: i, role: r, name: n ?? undefined } : null;
  });

  const setAuth = (token: string, role: string, id: string, name?: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    localStorage.setItem('userId', id);
    if (name) localStorage.setItem('userName', name);
    setToken(token);
    setUser({ id, role, name });
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, setAuth, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
