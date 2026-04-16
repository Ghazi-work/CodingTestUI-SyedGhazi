import { createContext, useContext, useState } from 'react';
import { login as loginService } from '../services/authService';
import { getStoredToken, setStoredToken, removeStoredToken } from '../services/api';

interface AuthContextValue {
  token: string | null;
  login: (username: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(getStoredToken);

  async function login(username: string, password: string) {
    const jwt = await loginService(username, password);
    setStoredToken(jwt);
    setToken(jwt);
  }

  function logout() {
    removeStoredToken();
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
