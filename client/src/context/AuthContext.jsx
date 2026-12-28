import React, { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);
const SESSION_KEY = 'sunshine_brew_user_session_v1';
const USERS_KEY = 'sunshine_brew_users_v1';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const readUsers = () => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  };

  const signUp = ({ fullName, email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = fullName.trim();
    const users = readUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      throw new Error('An account with this email already exists. Please sign in.');
    }
    const newUser = {
      id: `usr-${Date.now().toString(36)}`,
      fullName: cleanName,
      email: cleanEmail,
      password,
    };
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    } catch {
      // ignore storage errors
    }
    const sessionUser = { id: newUser.id, fullName: newUser.fullName, email: newUser.email };
    setUser(sessionUser);
    return sessionUser;
  };

  const signIn = ({ email, password }) => {
    const cleanEmail = email.trim().toLowerCase();
    const users = readUsers();
    const match = users.find((u) => u.email === cleanEmail);
    if (!match || match.password !== password) {
      throw new Error('Invalid email or password. Please check your credentials or create an account.');
    }
    const sessionUser = { id: match.id, fullName: match.fullName, email: match.email };
    setUser(sessionUser);
    return sessionUser;
  };

  const signOut = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
