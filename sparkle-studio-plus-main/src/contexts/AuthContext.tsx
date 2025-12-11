import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, DEFAULT_USER, Position } from '@/lib/data';

interface AuthUser extends User {
  email: string;
  username: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (data: RegisterData) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updates: Partial<AuthUser>) => void;
  updateAvatar: (avatarUrl: string) => void;
  updateCover: (coverUrl: string) => void;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  name: string;
  position: Position;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simulated user storage (in real app, this would be a database)
const STORAGE_KEY = 'qors_users';
const SESSION_KEY = 'qors_session';

function getStoredUsers(): Record<string, AuthUser & { password: string }> {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : {};
}

function saveUsers(users: Record<string, AuthUser & { password: string }>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

function getSession(): AuthUser | null {
  const session = localStorage.getItem(SESSION_KEY);
  return session ? JSON.parse(session) : null;
}

function saveSession(user: AuthUser | null) {
  if (user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const session = getSession();
    if (session) {
      setUser(session);
    }
    setIsLoading(false);
  }, []);

  const login = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const users = getStoredUsers();
    const userEntry = Object.values(users).find(
      u => u.username.toLowerCase() === username.toLowerCase() || u.email.toLowerCase() === username.toLowerCase()
    );

    if (!userEntry) {
      return { success: false, error: 'Kullanıcı bulunamadı' };
    }

    if (userEntry.password !== password) {
      return { success: false, error: 'Şifre hatalı' };
    }

    const { password: _, ...userWithoutPassword } = userEntry;
    setUser(userWithoutPassword);
    saveSession(userWithoutPassword);
    return { success: true };
  };

  const register = async (data: RegisterData): Promise<{ success: boolean; error?: string }> => {
    const users = getStoredUsers();

    // Check if username exists
    if (Object.values(users).some(u => u.username.toLowerCase() === data.username.toLowerCase())) {
      return { success: false, error: 'Bu kullanıcı adı zaten kullanılıyor' };
    }

    // Check if email exists
    if (Object.values(users).some(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      return { success: false, error: 'Bu e-posta adresi zaten kayıtlı' };
    }

    const newUser: AuthUser & { password: string } = {
      ...DEFAULT_USER,
      id: `user-${Date.now()}`,
      username: data.username,
      email: data.email,
      password: data.password,
      name: data.name,
      handle: `@${data.username}`,
      position: data.position,
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=200",
      cover: "https://images.unsplash.com/photo-1556056504-5c7696c4c28d?auto=format&fit=crop&q=80&w=1200",
    };

    users[newUser.id] = newUser;
    saveUsers(users);

    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    saveSession(userWithoutPassword);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    saveSession(null);
  };

  const updateProfile = (updates: Partial<AuthUser>) => {
    if (!user) return;

    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    saveSession(updatedUser);

    // Also update in storage
    const users = getStoredUsers();
    const storedUser = users[user.id];
    if (storedUser) {
      users[user.id] = { ...storedUser, ...updates };
      saveUsers(users);
    }
  };

  const updateAvatar = (avatarUrl: string) => {
    updateProfile({ avatar: avatarUrl });
  };

  const updateCover = (coverUrl: string) => {
    updateProfile({ cover: coverUrl });
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout,
      updateProfile,
      updateAvatar,
      updateCover,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
