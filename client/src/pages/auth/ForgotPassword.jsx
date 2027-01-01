import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { authService } from '@/services/authService';
import { normalizeEmail } from '@/utils/formatters';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await authService.requestPasswordReset(normalizeEmail(email));
      setMessage('If an account exists for that email, a password reset link has been sent.');
    } catch (err) {
      setError(err?.message || 'Unable to send reset link right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-oat-border shadow-sm p-6 sm:p-8">
      <div className="text-center mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Account Recovery
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#5C1A1A] mt-1">Forgot Password</h1>
        <p className="text-sm text-espresso-roast/70 mt-1">
          Enter your email and we will send you a reset link.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          id="forgot-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div className="rounded-2xl bg-natural-green/15 border border-natural-green/30 px-4 py-3 text-xs font-medium text-espresso-roast">
            {message}
          </div>
        )}

        <Button type="submit" loading={loading} className="w-full" size="lg">
          Send Reset Link
        </Button>
      </form>

      <p className="text-center text-sm text-espresso-roast/70 mt-6">
        Remembered it?{' '}
        <Link to="/login" className="font-semibold text-[#5C1A1A] hover:underline">
          Back to Sign In
        </Link>
      </p>
    </div>
  );
}
