import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { normalizeEmail } from '@/utils/formatters';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  const { signUp } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cooldown > 0) return;
    setError('');
    setNotice('');
    setLoading(true);
    try {
      const res = await signUp({
        fullName: fullName.trim(),
        email: normalizeEmail(email),
        password,
      });
      if (res?.needsEmailConfirm || res?.needsEmailConfirmation) {
        setNotice('Account created! Please check your email to confirm before signing in.');
      } else {
        navigate(res?.user?.role === 'admin' ? '/admin' : '/');
      }
    } catch (err) {
      const msg = err?.message || 'Could not create account.';
      if (/only request this after/i.test(msg)) {
        setCooldown(60);
        setError('Too many requests. Please wait 60 seconds before trying again.');
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-oat-border shadow-sm p-6 sm:p-8">
      <div className="text-center mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Join Us
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#5C1A1A] mt-1">Create Account</h1>
        <p className="text-sm text-espresso-roast/70 mt-1">
          Save your favorite brews, addresses, and table reservations.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="register-name"
          name="fullName"
          type="text"
          label="Full Name"
          placeholder="Your name"
          autoComplete="name"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <Input
          id="register-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          id="register-password"
          name="password"
          type="password"
          label="Password"
          placeholder="At least 6 characters"
          autoComplete="new-password"
          minLength={6}
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {notice && (
          <div className="rounded-2xl bg-natural-green/15 border border-natural-green/30 px-4 py-3 text-xs font-medium text-espresso-roast">
            {notice}
          </div>
        )}

        <Button
          type="submit"
          loading={loading}
          disabled={cooldown > 0}
          className="w-full"
          size="lg"
        >
          {cooldown > 0 ? `Please wait ${cooldown}s` : 'Create Account'}
        </Button>
      </form>

      <p className="text-center text-sm text-espresso-roast/70 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-[#5C1A1A] hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
