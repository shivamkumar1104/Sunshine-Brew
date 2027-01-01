import React from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';

export default function VerifyEmail() {
  return (
    <div className="bg-white rounded-3xl border border-oat-border shadow-sm p-6 sm:p-8 text-center space-y-4">
      <div className="w-14 h-14 mx-auto rounded-full bg-golden-amber/20 flex items-center justify-center">
        <span className="material-symbols-outlined text-[30px] text-[#5C1A1A]">mark_email_read</span>
      </div>
      <h1 className="font-serif text-3xl font-bold text-[#5C1A1A]">Verify Your Email</h1>
      <p className="text-sm text-espresso-roast/75 leading-relaxed">
        We have sent a confirmation link to your inbox. Please click the link to activate your
        Sunshine Brew account, then sign in.
      </p>
      <div className="pt-2 flex flex-col gap-2">
        <Link to="/login">
          <Button variant="primary" className="w-full" size="lg">Go to Sign In</Button>
        </Link>
        <Link to="/">
          <Button variant="ghost" className="w-full" size="sm">Return Home</Button>
        </Link>
      </div>
    </div>
  );
}
