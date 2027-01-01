import React, { useState } from 'react';
import Button from '@/components/common/Button';

const RATING_LABELS = {
  1: 'Weak Brew',
  2: 'Decent',
  3: 'Smooth',
  4: 'Golden Roast',
  5: 'Pure Magic',
};

const TAG_OPTIONS = ['Best Coffee', 'Cozy Vibe', 'Great Service', 'Fresh Food', 'Work Friendly'];
const STORAGE_KEY = 'sunshine_brew_guest_reviews_v1';

function loadReviews(productId) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const all = raw ? JSON.parse(raw) : [];
    return productId ? all.filter((r) => !r.productId || r.productId === productId) : all;
  } catch {
    return [];
  }
}

export default function ReviewSection({ productId = null, heading = 'Share Your Brew Experience' }) {
  const [reviews, setReviews] = useState(() => loadReviews(productId));
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const toggleTag = (tag) => {
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) {
      setStatus('Please share a short note about your experience.');
      return;
    }
    const entry = {
      id: Date.now().toString(),
      productId,
      name: name.trim() || 'Guest',
      rating,
      tags: selectedTags,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    const next = [entry, ...loadReviews(null)];
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setReviews((prev) => [entry, ...prev]);
    setName('');
    setMessage('');
    setSelectedTags([]);
    setRating(5);
    setStatus('Thank you for sharing your brew experience!');
  };

  return (
    <section className="w-full bg-white border border-oat-border rounded-3xl p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Guest Feedback
        </p>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-espresso-roast mt-1">
          {heading}
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/75 mb-2">
            Your Rating: <span className="text-[#5C1A1A]">{RATING_LABELS[rating]}</span>
          </p>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                aria-label={`Rate ${star} stars`}
                className="p-1 transition-transform hover:scale-110"
              >
                <span
                  className={`material-symbols-outlined text-[28px] ${
                    star <= rating ? 'text-golden-amber icon-fill' : 'text-oat-border'
                  }`}
                >
                  star
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {TAG_OPTIONS.map((tag) => {
            const active = selectedTags.includes(tag);
            return (
              <button
                key={tag}
                type="button"
                onClick={() => toggleTag(tag)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[#5C1A1A] text-white border-[#5C1A1A]'
                    : 'bg-warm-cream/60 text-espresso-roast border-oat-border hover:border-[#5C1A1A]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name (optional)"
            className="w-full rounded-2xl border border-oat-border bg-warm-cream/40 px-4 py-2.5 text-sm text-espresso-roast focus:outline-none focus:border-[#5C1A1A]"
          />
        </div>

        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your favorite sip, dish, or moment..."
          className="w-full rounded-2xl border border-oat-border bg-warm-cream/40 px-4 py-3 text-sm text-espresso-roast focus:outline-none focus:border-[#5C1A1A]"
        />

        {status && (
          <p className="text-sm font-medium text-natural-green">{status}</p>
        )}

        <Button type="submit" variant="primary" size="md">
          Submit Feedback
        </Button>
      </form>

      {reviews.length > 0 && (
        <div className="mt-8 pt-6 border-t border-oat-border space-y-4">
          <h3 className="font-serif text-lg font-bold text-espresso-roast">Recent Notes</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.slice(0, 6).map((rev) => (
              <div
                key={rev.id}
                className="p-4 rounded-2xl bg-warm-cream/50 border border-oat-border/80 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-serif font-bold text-sm text-espresso-roast">
                    {rev.name}
                  </span>
                  <span className="text-xs font-semibold text-golden-amber">
                    {'★'.repeat(rev.rating)}
                  </span>
                </div>
                {rev.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {rev.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white border border-oat-border text-espresso-roast/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                <p className="text-sm text-espresso-roast/80 leading-relaxed">{rev.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
