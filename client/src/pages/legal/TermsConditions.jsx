import React from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: 'By accessing or using the Sunshine Brew Coffee House website, placing an online order, or reserving a table, you agree to be bound by these Terms & Conditions.',
  },
  {
    title: '2. Menu, Pricing & Availability',
    body: 'All menu prices are listed in Indian Rupees (INR) and are subject to change without prior notice. Seasonal beverages, pastries, and kitchen plates are prepared fresh daily and are subject to availability.',
  },
  {
    title: '3. Orders, Payments & Delivery',
    body: 'Orders placed online can be paid via Razorpay (Cards, UPI, NetBanking) or Cash on Delivery where available. Delivery is complimentary on orders of ₹1,000 or more; a ₹40 delivery fee applies to orders below ₹1,000 within our Hyderabad service area.',
  },
  {
    title: '4. Cancellations & Refunds',
    body: 'Because food and specialty coffee are crafted fresh to order, cancellations are accepted only before preparation begins. If an item is unavailable or arrives damaged, please contact us within 2 hours at +91 72078 79056 or support@sunshinebrew.co.in for a replacement or refund.',
  },
  {
    title: '5. Table Reservations',
    body: 'Reservations are held for 15 minutes past the scheduled time. For group bookings or special dietary requests, please notify us in advance via the Reservations page.',
  },
  {
    title: '6. Intellectual Property & Governing Law',
    body: 'All branding, logos, photography, and content on this website belong to Sunshine Brew Coffee House. These terms are governed by the laws of India, with jurisdiction in Hyderabad, Telangana.',
  },
];

export default function TermsConditions() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
      <div className="space-y-2 border-b border-oat-border pb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta-latte">
          Legal · Sunshine Brew Coffee House
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#5C1A1A]">
          Terms &amp; Conditions
        </h1>
        <p className="text-sm text-espresso-roast/70">
          Last updated: January 2027 · 42 Sunlit Courtyard, Jubilee Hills, Hyderabad, Telangana 500033
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-oat-border p-6 sm:p-10 shadow-sm space-y-6">
        <p className="text-sm sm:text-base text-espresso-roast/85 leading-relaxed">
          Welcome to Sunshine Brew Coffee House. Please review these Terms &amp; Conditions carefully
          before using our online ordering, table reservation, or account services.
        </p>

        {SECTIONS.map((sec) => (
          <div key={sec.title} className="space-y-2">
            <h2 className="font-serif text-xl font-bold text-espresso-roast">{sec.title}</h2>
            <p className="text-sm sm:text-base text-espresso-roast/80 leading-relaxed">{sec.body}</p>
          </div>
        ))}

        <div className="pt-4 border-t border-oat-border flex flex-wrap items-center justify-between gap-3 text-sm">
          <span className="text-espresso-roast/70">
            Support:{' '}
            <a
              href="mailto:support@sunshinebrew.co.in"
              className="font-semibold text-[#5C1A1A] hover:underline"
            >
              support@sunshinebrew.co.in
            </a>
          </span>
          <Link to="/privacy" className="font-semibold text-[#5C1A1A] hover:underline">
            Read Privacy Policy →
          </Link>
        </div>
      </div>
    </section>
  );
}
