import { supabase } from '@/lib/supabase';
import { normalizeEmail } from '@/utils/formatters';

const USERS_KEY = 'sunshine_brew_users_v1';
const AUTH_TIMEOUT_MS = 8000;

function readLocalUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalUsers(users) {
  try {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  } catch {
    // ignore storage errors
  }
}

function withTimeout(promise, ms = AUTH_TIMEOUT_MS) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const err = new Error('Request timed out. Server is unreachable.');
      err.code = 'AUTH_TIMEOUT';
      reject(err);
    }, ms);

    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

function isNetworkError(err) {
  const msg = String(err?.message || '').toLowerCase();
  return (
    err?.code === 'AUTH_TIMEOUT' ||
    err?.name === 'TypeError' ||
    msg.includes('failed to fetch') ||
    msg.includes('networkerror') ||
    msg.includes('network request failed') ||
    msg.includes('timed out') ||
    msg.includes('load failed')
  );
}

const profileRoleCache = new Map();
let profilesBlocked = false;

export async function fetchProfileRole(userId, fallbackRole = 'user') {
  if (!supabase || !userId || profilesBlocked) return fallbackRole;
  if (profileRoleCache.has(userId)) {
    return profileRoleCache.get(userId);
  }
  try {
    const { data, error, status } = await withTimeout(
      supabase.from('profiles').select('role').eq('id', userId).maybeSingle(),
      4000
    );
    if (status === 401 || status === 403 || error?.code === '42501') {
      // Stop retrying if RLS/grants block access to profiles
      profilesBlocked = true;
      return fallbackRole;
    }
    if (!error && data?.role) {
      profileRoleCache.set(userId, data.role);
      return data.role;
    }
  } catch {
    // fallback silently
  }
  return fallbackRole;
}

function registerLocal({ fullName, email, password }) {
  const cleanEmail = normalizeEmail(email);
  const cleanName = String(fullName || '').trim();
  const users = readLocalUsers();
  if (users.some((u) => u.email === cleanEmail)) {
    throw new Error('An account with this email already exists. Please sign in.');
  }
  const newUser = {
    id: `usr-${Date.now().toString(36)}`,
    fullName: cleanName,
    email: cleanEmail,
    password,
    role: users.length === 0 ? 'admin' : 'user',
  };
  saveLocalUsers([...users, newUser]);
  return {
    user: {
      id: newUser.id,
      fullName: newUser.fullName,
      email: newUser.email,
      role: newUser.role,
    },
    needsEmailConfirm: false,
    needsEmailConfirmation: false,
    accessToken: null,
    localFallback: true,
  };
}

function loginLocal({ email, password }) {
  const cleanEmail = normalizeEmail(email);
  const users = readLocalUsers();
  const match = users.find((u) => u.email === cleanEmail);
  if (!match || match.password !== password) {
    throw new Error(
      'Invalid email or password. Please check your credentials or create an account.'
    );
  }
  return {
    user: {
      id: match.id,
      fullName: match.fullName,
      email: match.email,
      role: match.role || 'user',
    },
    accessToken: null,
    localFallback: true,
  };
}

export const authService = {
  async login({ email, password }) {
    const cleanEmail = normalizeEmail(email);
    if (supabase) {
      try {
        const { data, error } = await withTimeout(
          supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          })
        );
        if (error) {
          if (isNetworkError(error)) {
            return loginLocal({ email: cleanEmail, password });
          }
          throw error;
        }
        const role = await fetchProfileRole(
          data.user.id,
          data.user.user_metadata?.role || 'user'
        );
        return {
          user: {
            id: data.user.id,
            email: data.user.email,
            fullName: data.user.user_metadata?.full_name || '',
            role,
          },
          accessToken: data.session?.access_token || null,
        };
      } catch (err) {
        if (isNetworkError(err)) {
          return loginLocal({ email: cleanEmail, password });
        }
        throw err;
      }
    }

    return loginLocal({ email: cleanEmail, password });
  },

  async register({ fullName, email, password }) {
    const cleanEmail = normalizeEmail(email);
    const cleanName = String(fullName || '').trim();

    if (supabase) {
      try {
        const { data, error } = await withTimeout(
          supabase.auth.signUp({
            email: cleanEmail,
            password,
            options: { data: { full_name: cleanName } },
          })
        );
        if (error) {
          if (isNetworkError(error)) {
            return registerLocal({ fullName: cleanName, email: cleanEmail, password });
          }
          throw error;
        }
        const needsConfirm = Boolean(data.user && !data.session);
        const role = data.user
          ? await fetchProfileRole(data.user.id, data.user.user_metadata?.role || 'user')
          : 'user';
        return {
          user: data.user
            ? {
                id: data.user.id,
                email: data.user.email,
                fullName: cleanName,
                role,
              }
            : null,
          needsEmailConfirm: needsConfirm,
          needsEmailConfirmation: needsConfirm,
          accessToken: data.session?.access_token || null,
        };
      } catch (err) {
        if (isNetworkError(err)) {
          return registerLocal({ fullName: cleanName, email: cleanEmail, password });
        }
        throw err;
      }
    }

    return registerLocal({ fullName: cleanName, email: cleanEmail, password });
  },

  async logout() {
    if (supabase) {
      await withTimeout(supabase.auth.signOut(), 3000).catch(() => {});
    }
  },

  async loginWithGoogle() {
    if (!supabase) {
      throw new Error('Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in client/.env.');
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
      },
    });
    if (error) throw error;
  },

  async requestPasswordReset(email) {
    const cleanEmail = normalizeEmail(email);
    if (supabase) {
      try {
        const { error } = await withTimeout(
          supabase.auth.resetPasswordForEmail(cleanEmail, {
            redirectTo: `${window.location.origin}/login`,
          })
        );
        if (error) throw error;
        return { ok: true };
      } catch (err) {
        if (isNetworkError(err)) {
          return { ok: true, simulated: true };
        }
        throw err;
      }
    }
    return { ok: true, simulated: true };
  },
};
