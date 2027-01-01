import React from 'react';
import { Link } from 'react-router-dom';
import Button from '@/components/common/Button';

export default function NotFound() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-20 sm:py-28 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-terracotta-latte">
        Error 404
      </p>
      <h1 className="font-serif text-5xl sm:text-6xl font-bold text-[#5C1A1A] mt-3">
        Page Not Found
      </h1>
      <p className="text-base text-espresso-roast/75 mt-4 max-w-md mx-auto leading-relaxed">
        Looks like this cup cooled down before we could find it. Let us take you back to the
        warmth of Sunshine Brew.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link to="/">
          <Button variant="primary" size="lg">Back to Home</Button>
        </Link>
        <Link to="/products">
          <Button variant="outline" size="lg">Explore Menu</Button>
        </Link>
      </div>
    </section>
  );
}
