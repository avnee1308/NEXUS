import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';

export type View = 'auth' | 'selection' | 'dashboard' | 'checkout' | 'success' | 'market' | 'orders' | 'inventory' | 'cart';

interface AuthContextType {
  user: User | null;
  role: UserRole;
  setRole: (role: UserRole) => void;
  login: (email: string, userData?: Partial<User>) => void;
  logout: () => void;
  isLoading: boolean;
  currentView: View;
  setCurrentView: (view: View) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRoleState] = useState<UserRole>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<View>('selection');

  useEffect(() => {
    const savedUser = localStorage.getItem('nexus_user');
    const savedRole = localStorage.getItem('nexus_role') as UserRole;
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setCurrentView('dashboard');
    }
    if (savedRole) {
      setRoleState(savedRole);
    }
    setIsLoading(false);
  }, []);

  const setRole = (newRole: UserRole) => {
    setRoleState(newRole);
    if (newRole) {
      localStorage.setItem('nexus_role', newRole);
    } else {
      localStorage.removeItem('nexus_role');
    }
  };

  const login = (email: string, userData: Partial<User> = {}) => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      role: role,
      ...userData,
    };
    setUser(newUser);
    localStorage.setItem('nexus_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    setRoleState(null);
    localStorage.removeItem('nexus_user');
    localStorage.removeItem('nexus_role');
  };

  return (
    <AuthContext.Provider value={{ user, role, setRole, login, logout, isLoading, currentView, setCurrentView }}>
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
