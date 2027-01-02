import React, { createContext, useContext, useEffect, useState } from 'react';
import { authService, fetchProfileRole } from '@/services/authService';
import { supabase } from '@/lib/supabase';

const AuthContext = createContext(null);
const SESSION_KEY = 'sunshine_brew_user_session_v1';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed?.user || parsed || null;
    } catch {
      return null;
    }
  });
  const [accessToken, setAccessToken] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed?.accessToken || null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify({ user, accessToken }));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user, accessToken]);

  useEffect(() => {
    if (!supabase) return undefined;
    let mounted = true;
    let hydratedUserId = null;

    const hydrateSession = async (session) => {
      if (!mounted || !session?.user) return;
      const u = session.user;
      if (hydratedUserId === u.id) return;
      hydratedUserId = u.id;
      const role = await fetchProfileRole(u.id, u.user_metadata?.role || 'user');
      if (!mounted) return;
      setUser({
        id: u.id,
        email: u.email,
        fullName: u.user_metadata?.full_name || '',
        role,
      });
      setAccessToken(session.access_token || null);
    };

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (data?.session) return hydrateSession(data.session);
        return undefined;
      })
      .catch(() => {})
      .finally(() => {
        if (mounted) setLoading(false);
      });

    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === 'SIGNED_OUT') {
        hydratedUserId = null;
        return;
      }
      if (session?.user) {
        hydrateSession(session);
      }
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const signUp = async ({ fullName, email, password }) => {
    const res = await authService.register({ fullName, email, password });
    if (!res.needsEmailConfirm && res.user) {
      setUser(res.user);
      setAccessToken(res.accessToken);
    }
    return res;
  };

  const signIn = async ({ email, password }) => {
    const res = await authService.login({ email, password });
    setUser(res.user);
    setAccessToken(res.accessToken);
    return res;
  };

  const signOut = async () => {
    await authService.logout();
    setUser(null);
    setAccessToken(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        accessToken,
        loading,
        role: user?.role || 'guest',
        isAdmin: user?.role === 'admin',
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
