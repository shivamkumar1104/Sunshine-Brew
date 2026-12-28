import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function LoginPage() {
  const [mode, setMode] = useState('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { user, signIn, signUp, signOut } = useAuth();
  const { showToast } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || '/';

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || password.length < 6) {
      setErrorMsg('Please enter a valid email and a password of at least 6 characters.');
      return;
    }
    if (mode === 'signup' && !fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    setSubmitting(true);
    try {
      if (mode === 'signup') {
        signUp({ fullName, email: cleanEmail, password });
        showToast('Account created! Welcome to Sunshine Brew.');
      } else {
        signIn({ email: cleanEmail, password });
        showToast('Welcome back to Sunshine Brew!');
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrorMsg(err?.message || 'Authentication failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (user) {
    return (
      <main className="flex-grow flex items-center justify-center px-4 py-16 bg-warm-cream">
        <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-oat-border shadow-sm text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#5C1A1A] text-white font-serif text-2xl font-bold flex items-center justify-center mx-auto">
            {(user.fullName?.[0] || user.email?.[0] || 'U').toUpperCase()}
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold text-[#5C1A1A]">
              {user.fullName || 'Sunshine Brew Member'}
            </h1>
            <p className="text-sm text-espresso-roast/75 mt-1">{user.email}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/menu')}
              className="flex-1 py-2.5 rounded-full bg-[#5C1A1A] text-white text-sm font-semibold hover:bg-espresso-roast transition-colors"
            >
              Browse Menu
            </button>
            <button
              type="button"
              onClick={() => {
                signOut();
                showToast('Signed out');
              }}
              className="flex-1 py-2.5 rounded-full border border-oat-border text-espresso-roast text-sm font-semibold hover:bg-warm-cream transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow flex items-center justify-center px-4 py-16 bg-warm-cream">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-oat-border shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-latte">
            Member Access
          </span>
          <h1 className="font-serif text-3xl font-bold text-[#5C1A1A]">
            {mode === 'signin' ? 'Sign In' : 'Create Account'}
          </h1>
          <p className="text-sm text-espresso-roast/75">
            {mode === 'signin'
              ? 'Welcome back to Sunshine Brew Coffee House.'
              : 'Join Sunshine Brew for faster ordering and table reservations.'}
          </p>
        </div>

        {/* Mode Switch Tabs */}
        <div className="grid grid-cols-2 bg-oat-milk p-1 rounded-full border border-oat-border">
          <button
            type="button"
            onClick={() => {
              setMode('signin');
              setErrorMsg('');
            }}
            className={`py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
              mode === 'signin'
                ? 'bg-[#5C1A1A] text-white shadow-xs'
                : 'text-espresso-roast/80 hover:text-[#5C1A1A]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setErrorMsg('');
            }}
            className={`py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors ${
              mode === 'signup'
                ? 'bg-[#5C1A1A] text-white shadow-xs'
                : 'text-espresso-roast/80 hover:text-[#5C1A1A]'
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-xs font-semibold uppercase tracking-wider text-espresso-roast/80 mb-1.5"
              >
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                required
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                onBlur={(e) => setFullName(e.target.value.trim())}
                placeholder="Aarav Sharma"
                className="form-input-soft"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-xs font-semibold uppercase tracking-wider text-espresso-roast/80 mb-1.5"
            >
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={(e) => setEmail(e.target.value.trim().toLowerCase())}
              placeholder="you@example.com"
              className="form-input-soft"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="block text-xs font-semibold uppercase tracking-wider text-espresso-roast/80 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="form-input-soft pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-espresso-roast/60 hover:text-[#5C1A1A] transition-colors"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs text-error bg-error/10 border border-error/20 rounded-xl px-3.5 py-2.5">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-full bg-[#5C1A1A] text-white font-semibold text-sm hover:bg-espresso-roast transition-colors disabled:opacity-60"
          >
            {submitting
              ? 'Please wait...'
              : mode === 'signin'
                ? 'Sign In'
                : 'Create Account'}
          </button>
        </form>
      </div>
    </main>
  );
}
