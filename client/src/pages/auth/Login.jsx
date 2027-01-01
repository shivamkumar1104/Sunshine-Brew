import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { normalizeEmail } from '@/utils/formatters';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signIn({ email: normalizeEmail(email), password });
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err?.message || 'Unable to sign in. Please try again.';
      if (/invalid login credentials/i.test(msg)) {
        setError('Invalid email or password. Please check your credentials.');
      } else if (/email not confirmed/i.test(msg)) {
        setError('Please confirm your email address before signing in.');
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
          Member Access
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#5C1A1A] mt-1">Sign In</h1>
        <p className="text-sm text-espresso-roast/70 mt-1">
          Welcome back to Sunshine Brew Coffee House.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="login-email"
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
          id="login-password"
          name="password"
          type="password"
          label="Password"
          placeholder="••••••••"
          autoComplete="current-password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-xs font-semibold text-[#5C1A1A] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <Button type="submit" loading={loading} className="w-full" size="lg">
          Sign In
        </Button>
      </form>

      <p className="text-center text-sm text-espresso-roast/70 mt-6">
        New to Sunshine Brew?{' '}
        <Link to="/register" className="font-semibold text-[#5C1A1A] hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
