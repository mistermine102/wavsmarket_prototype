import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  // null = account created via Google without a producer name yet (spec §1).
  // Until a nickname is chosen, the nickname gate blocks the entire app.
  name: string | null;
  email: string;
  // Self-declared legal name used only to fill in license agreements (spec §7/§12).
  // Asked at first checkout or set in Settings; never shown publicly.
  legalName: string | null;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (name: string | null, email: string) => void;
  setNickname: (name: string) => void;
  setLegalName: (legalName: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // Check local storage on mount to persist login across reloads (optional for this demo, but good practice)
  useEffect(() => {
    const storedUser = localStorage.getItem('wavs_user');
    if (storedUser) {
      const parsed = JSON.parse(storedUser);
      setUser({ name: parsed.name ?? null, email: parsed.email, legalName: parsed.legalName ?? null });
    }
  }, []);

  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem('wavs_user', JSON.stringify(u));
    else localStorage.removeItem('wavs_user');
  };

  const login = (name: string | null, email: string) => {
    persist({ name, email, legalName: null });
  };

  const setNickname = (name: string) => {
    if (user) persist({ ...user, name });
  };

  const setLegalName = (legalName: string) => {
    if (user) persist({ ...user, legalName });
  };

  const logout = () => {
    persist(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, setNickname, setLegalName, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
