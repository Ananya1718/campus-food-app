import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { User } from '../types';
import * as storage from '../lib/storage';

const SESSION_KEY = '@foodapp_session_v1';

type AuthContextType = {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  signup: (name: string, email: string, password: string) => Promise<User>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      await storage.seedIfNeeded();
      const sessionId = await AsyncStorage.getItem(SESSION_KEY);
      if (sessionId) {
        const users = await storage.getUsers();
        const found = users.find((u) => u.id === sessionId) || null;
        if (mounted) setUser(found);
      }
      if (mounted) setLoading(false);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const login = async (email: string, password: string) => {
    const found = await storage.findUserByEmail(email);
    if (!found) throw new Error('User not found');
    if (found.password !== password) throw new Error('Invalid credentials');
    await AsyncStorage.setItem(SESSION_KEY, found.id);
    setUser(found);
    return found;
  };

  const signup = async (name: string, email: string, password: string) => {
    const exists = await storage.findUserByEmail(email);
    if (exists) throw new Error('Email already in use');
    const newUser = await storage.addUser({ name, email, password, role: 'student' });
    await AsyncStorage.setItem(SESSION_KEY, newUser.id);
    setUser(newUser);
    return newUser;
  };

  const logout = async () => {
    await AsyncStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}