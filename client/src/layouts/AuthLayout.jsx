import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import emblemLogo from '@/assets/logos/sunshine-brew-emblem.png';

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-warm-cream flex flex-col">
      <header className="w-full border-b border-oat-border bg-white/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={emblemLogo}
              alt="Sunshine Brew logo"
              className="w-10 h-10 rounded-full object-cover border border-oat-border"
            />
            <span className="font-serif text-lg font-bold tracking-[0.06em] text-[#5C1A1A] uppercase">
              Sunshine Brew
            </span>
          </Link>
          <Link
            to="/"
            className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/75 hover:text-[#5C1A1A] transition-colors"
          >
            Back to Café
          </Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center px-4 py-10 sm:py-14">
        <div className="w-full max-w-md">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
