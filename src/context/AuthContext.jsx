import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { siteConfig } from '../config/site';

const AuthContext = createContext(null);

const SESSION_KEY = 'yashturf_session';

// -----------------------------------------------------------------------
// Auth provider abstraction. Today this is a fully local/fake implementation.
// To move to Firebase later, replace the bodies of `sendOtp` / `verifyOtp`
// with `signInWithPhoneNumber` / `confirmationResult.confirm(otp)` calls —
// the rest of the app only depends on this context's public interface, so
// no other file needs to change.
// -----------------------------------------------------------------------

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {
      // ignore corrupted session
    }
    setLoading(false);
  }, []);

  const sendOtp = useCallback(async (phone) => {
    // Simulated network delay — replace with Firebase signInWithPhoneNumber later.
    await new Promise((res) => setTimeout(res, 900));
    return { success: true, phone };
  }, []);

  const verifyOtp = useCallback(async (phone, otp) => {
    await new Promise((res) => setTimeout(res, 1000));
    if (otp === siteConfig.otp.validCode) {
      const newUser = { phone, loggedInAt: new Date().toISOString() };
      localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
      setUser(newUser);
      return { success: true };
    }
    return { success: false, error: 'Invalid OTP. Please try again.' };
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, isAuthenticated: !!user, sendOtp, verifyOtp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
