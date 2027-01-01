import React from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: '1. Information We Collect',
    body: 'When you place an order, reserve a table, create an account, or subscribe to Morning Letters at Sunshine Brew Coffee House, we collect only the details needed to serve you: your name, email address, phone number, delivery address in Hyderabad, and order or reservation preferences.',
  },
  {
    title: '2. How We Use Your Information',
    body: 'We use your information to prepare and deliver your food and beverage orders, confirm table reservations, process payments securely via Razorpay, send order or booking updates, and respond to guest feedback.',
  },
  {
    title: '3. Payments & Third-Party Services',
    body: 'Online payments are processed through Razorpay using encrypted HTTPS connections. Sunshine Brew does not store your full card numbers, CVV, or UPI PINs on our servers. Authentication and session management may use Supabase Auth or local session storage.',
  },
  {
    title: '4. Cookies & Local Storage',
    body: 'We use browser local storage to keep your shopping cart, saved addresses, and sign-in session intact across page refreshes. You may clear your browser storage at any time.',
  },
  {
    title: '5. Data Sharing & Security',
    body: 'We never sell or rent your personal data to third parties. Access to customer orders and profiles is restricted to authorized Sunshine Brew staff solely for fulfillment and customer support.',
  },
  {
    title: '6. Your Rights & Contact',
    body: 'You may request access to, correction of, or deletion of your personal data at any time by contacting us at support@sunshinebrew.co.in or calling +91 72078 79056.',
  },
];

export default function PrivacyPolicy() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 border-b border-oat-border pb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta-latte">
          Legal · Sunshine Brew Coffee House
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#5C1A1A]">
          Privacy Policy
        </h1>
        <p className="text-sm text-espresso-roast/70">
          Last updated: January 2027 · 42 Sunlit Courtyard, Jubilee Hills, Hyderabad, Telangana 500033
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-oat-border p-6 sm:p-10 shadow-sm space-y-6">
        <p className="text-sm sm:text-base text-espresso-roast/85 leading-relaxed">
          Your privacy matters to us. This Privacy Policy explains how Sunshine Brew Coffee House
          collects, uses, and protects your personal information when you visit our website, dine
          with us in Hyderabad, or order online.
        </p>

        {SECTIONS.map((sec) => (
          <div key={sec.title} className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-espresso-roast">{sec.title}</h2>
            <p className="text-sm sm:text-base text-espresso-roast/80 leading-relaxed">{sec.body}</p>
          </div>
        ))}

        <div className="pt-4 border-t border-oat-border flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="text-espresso-roast/70">
            Questions? Email{' '}
            <a
              href="mailto:support@sunshinebrew.co.in"
              className="font-semibold text-[#5C1A1A] hover:underline"
            >
              support@sunshinebrew.co.in
            </a>
          </span>
          <Link to="/terms" className="font-semibold text-[#5C1A1A] hover:underline">
            Read Terms &amp; Conditions →
          </Link>
        </div>
      </div>
    </section>
  );
}
