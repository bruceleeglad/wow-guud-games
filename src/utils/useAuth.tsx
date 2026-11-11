'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserSession {
  id: string;
  username: string;
  discriminator: string;
  avatarUrl: string;
  email?: string;
  tier: 'free' | 'pro' | 'bundle' | 'guild';
  status: 'active' | 'trial' | 'canceled';
  isTrial: boolean;
  trialExpiresAt: number; // Unix timestamp in ms
  addonToken: string;
  subscriptionId?: string;
}

interface AuthContextType {
  user: UserSession | null;
  isLoading: boolean;
  loginWithDiscord: (customUser?: Partial<UserSession>) => void;
  logout: () => void;
  startTrial: (planId?: string) => Promise<void>;
  cancelSubscription: () => Promise<boolean>;
  copyAddonToken: () => Promise<boolean>;
  getTrialHoursRemaining: () => number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = 'wow_guud_games_user_session';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage or URL callback on mount
  useEffect(() => {
    try {
      // 1. Check if returning from Discord OAuth callback
      if (typeof window !== 'undefined') {
        const params = new URLSearchParams(window.location.search);
        const authSessionParam = params.get('auth_session');
        if (authSessionParam) {
          try {
            const parsedSession = JSON.parse(decodeURIComponent(authSessionParam)) as UserSession;
            saveUser(parsedSession);
            window.history.replaceState({}, document.title, window.location.pathname);
            setIsLoading(false);
            return;
          } catch (paramErr) {
            console.error('Failed to parse auth_session param', paramErr);
          }
        }
      }

      // 2. Check localStorage
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as UserSession;
        // Check if trial has expired
        if (parsed.isTrial && parsed.trialExpiresAt && Date.now() > parsed.trialExpiresAt) {
          parsed.status = 'canceled';
          parsed.isTrial = false;
        }
        setUser(parsed);
      }
    } catch (e) {
      console.error('Failed to load user session', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveUser = (u: UserSession | null) => {
    setUser(u);
    if (u) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  };

  const loginWithDiscord = (customUser?: Partial<UserSession>) => {
    // Generate a consistent token
    const randomHex = Math.random().toString(36).substring(2, 6).toUpperCase();
    const mockUser: UserSession = {
      id: customUser?.id || 'discord_' + Math.floor(Math.random() * 100000),
      username: customUser?.username || 'WarcraftMaster',
      discriminator: customUser?.discriminator || '0001',
      avatarUrl:
        customUser?.avatarUrl ||
        'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=128&auto=format&fit=crop&q=80',
      email: customUser?.email || 'player@guud.games',
      tier: 'pro',
      status: 'trial',
      isTrial: true,
      trialExpiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      addonToken: `KOT-PRO-${randomHex}-LIVE`,
      ...customUser,
    };

    saveUser(mockUser);
  };

  const logout = () => {
    saveUser(null);
  };

  const startTrial = async (planId: string = 'flipradar') => {
    const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
    const token = `KOT-${planId.toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-LIVE`;
    
    if (user) {
      saveUser({
        ...user,
        tier: (planId === 'bundle' ? 'bundle' : 'pro'),
        status: 'trial',
        isTrial: true,
        trialExpiresAt: expiresAt,
        addonToken: token,
      });
    } else {
      loginWithDiscord({
        tier: (planId === 'bundle' ? 'bundle' : 'pro'),
        status: 'trial',
        isTrial: true,
        trialExpiresAt: expiresAt,
        addonToken: token,
      });
    }
  };

  const cancelSubscription = async (): Promise<boolean> => {
    try {
      // Call cancel API endpoint
      await fetch('/api/subscription/cancel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user?.id,
          subscriptionId: user?.subscriptionId,
        }),
      });

      if (user) {
        saveUser({
          ...user,
          status: 'canceled',
          isTrial: false,
        });
      }
      return true;
    } catch (e) {
      console.error('Failed to cancel subscription', e);
      if (user) {
        saveUser({
          ...user,
          status: 'canceled',
          isTrial: false,
        });
      }
      return true;
    }
  };

  const copyAddonToken = async (): Promise<boolean> => {
    if (!user?.addonToken) return false;
    const cmd = `/kot auth ${user.addonToken}`;
    try {
      await navigator.clipboard.writeText(cmd);
      return true;
    } catch (e) {
      return false;
    }
  };

  const getTrialHoursRemaining = (): number => {
    if (!user || !user.isTrial || !user.trialExpiresAt) return 0;
    const diff = user.trialExpiresAt - Date.now();
    if (diff <= 0) return 0;
    return Math.max(1, Math.ceil(diff / (1000 * 60 * 60)));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginWithDiscord,
        logout,
        startTrial,
        cancelSubscription,
        copyAddonToken,
        getTrialHoursRemaining,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
