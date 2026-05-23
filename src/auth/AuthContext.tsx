import React, { createContext, useContext, useState, useCallback } from 'react';

export interface User {
  email: string;
  role: 'volunteer' | 'host';
}

interface AuthContextValue {
  isAuthenticated: boolean;
  user: User | null;
  signIn: (email: string, password: string) => boolean;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const DEMO_EMAIL = 'volunteer@ahlen.de';
const HOST_EMAIL = 'host@ahlen.de';
const DEMO_PASSWORD = 'demo1234';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const signIn = useCallback((email: string, password: string): boolean => {
    const formattedEmail = email.trim().toLowerCase();
    if (formattedEmail === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setUser({ email: formattedEmail, role: 'volunteer' });
      return true;
    } else if (formattedEmail === HOST_EMAIL && password === DEMO_PASSWORD) {
      setUser({ email: formattedEmail, role: 'host' });
      return true;
    }
    return false;
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated: !!user, user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
  return ctx;
}
