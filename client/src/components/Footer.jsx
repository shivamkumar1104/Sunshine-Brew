import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';
import emblemLogo from '../assets/logos/sunshine-brew-emblem.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useCart();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await api.subscribeNewsletter(email.trim());
      showToast(res.message || 'Subscribed to Sunshine Brew updates!');
      setEmail('');
    } catch (err) {
      showToast(err.message || 'Could not subscribe right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="w-full bg-espresso-roast text-warm-cream mt-auto">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2.5">
            <img
              src={emblemLogo}
              alt="Sunshine Brew logo"
              className="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm border border-golden-amber/30"
            />
            <div>
              <span className="font-serif text-xl font-bold text-warm-cream block leading-tight">
                Sunshine Brew
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-golden-amber">
                Roastery &amp; Café
              </span>
            </div>
          </div>
          <p className="text-sm text-warm-cream/75 leading-relaxed max-w-xs">
            Small-batch specialty coffee roasted weekly, paired with seasonal plant-forward plates
            in a warm neighborhood sanctuary.
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-base font-semibold text-warm-cream mb-1">Quick Links</h4>
          <Link
            to="/"
            className="text-sm text-warm-cream/75 hover:text-golden-amber transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/menu"
            className="text-sm text-warm-cream/75 hover:text-golden-amber transition-colors duration-200"
          >
            Seasonal Menu
          </Link>
          <Link
            to="/about"
            className="text-sm text-warm-cream/75 hover:text-golden-amber transition-colors duration-200"
          >
            Our Story
          </Link>
          <Link
            to="/reservations"
            className="text-sm text-warm-cream/75 hover:text-golden-amber transition-colors duration-200"
          >
            Reservations
          </Link>
          <Link
            to="/ordering"
            className="text-sm text-warm-cream/75 hover:text-golden-amber transition-colors duration-200"
          >
            Order Online
          </Link>
        </div>

        {/* Contact & Hours */}
        <div className="flex flex-col gap-3 text-sm text-warm-cream/75">
          <h4 className="font-serif text-base font-semibold text-warm-cream mb-1">Visit &amp; Contact</h4>
          <p className="leading-relaxed">
            42 Sunlit Courtyard, Jubilee Hills
            <br />
            Hyderabad, Telangana 500033
          </p>
          <p>
            <strong className="text-warm-cream font-medium">Hours:</strong> Mon–Sun, 7:30 AM – 9:30 PM
          </p>
          <p>
            <strong className="text-warm-cream font-medium">Call:</strong>{' '}
            <a
              href="tel:+917207879056"
              className="hover:text-golden-amber transition-colors duration-200"
            >
              +91 72078 79056
            </a>
          </p>
          <p>
            <strong className="text-warm-cream font-medium">Email:</strong>{' '}
            <a
              href="mailto:support@sunshinebrew.co.in"
              className="hover:text-golden-amber transition-colors duration-200"
            >
              support@sunshinebrew.co.in
            </a>
          </p>
        </div>

        {/* Newsletter Signup */}
        <div className="flex flex-col gap-3">
          <h4 className="font-serif text-base font-semibold text-warm-cream mb-1">
            Morning Letters
          </h4>
          <p className="text-sm text-warm-cream/75 leading-relaxed">
            First dibs on micro-lot roasts, tasting mornings, and seasonal pastries.
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 mt-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="flex-1 bg-warm-cream/10 border border-warm-cream/20 rounded-full px-4 py-2.5 text-sm text-warm-cream placeholder:text-warm-cream/50 focus:outline-none focus:border-golden-amber focus:ring-1 focus:ring-golden-amber transition-colors"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-golden-amber text-espresso-roast font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-terracotta-latte hover:text-warm-cream transition-all duration-200 disabled:opacity-60 whitespace-nowrap"
            >
              {submitting ? 'Joining...' : 'Join'}
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-warm-cream/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-warm-cream/55">
          <p>© {new Date().getFullYear()} Sunshine Brew Coffee House. All rights reserved.</p>
          <p>Roasted with care · Small-batch &amp; plant-forward</p>
        </div>
      </div>
    </footer>
  );
}
