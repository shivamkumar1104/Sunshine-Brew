import React, { useEffect, useState } from 'react';
import { useCart } from '../context/CartContext';
import heroImg from '../assets/images/about-interior-hero.jpg';
import narrativeImg1 from '../assets/images/avocado-toast-floral.jpg';
import narrativeImg2 from '../assets/images/friends-coffee-house.jpg';

const FEEDBACK_STORAGE_KEY = 'sunshine_brew_guest_feedback_v1';

const RATING_LABELS = {
  1: 'Weak Brew',
  2: 'Decent',
  3: 'Smooth',
  4: 'Golden Roast',
  5: 'Pure Magic',
};

const HIGHLIGHT_TAGS = [
  'Best Coffee',
  'Cozy Vibe',
  'Great Service',
  'Fresh Food',
  'Work Friendly',
];

export default function AboutPage() {
  const [guestName, setGuestName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [selectedTags, setSelectedTags] = useState([]);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackList, setFeedbackList] = useState(() => {
    try {
      const saved = localStorage.getItem(FEEDBACK_STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [submittedNotice, setSubmittedNotice] = useState('');
  const { showToast } = useCart();

  useEffect(() => {
    try {
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(feedbackList));
    } catch {
      // ignore storage errors
    }
  }, [feedbackList]);

  const toggleTag = (tag) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleFeedbackSubmit = (e) => {
    e.preventDefault();
    if (!rating) {
      showToast('Please choose a star rating.');
      return;
    }
    if (!guestName.trim() || !feedbackText.trim()) {
      showToast('Please enter your name and feedback message.');
      return;
    }

    const entry = {
      id: `fb-${Date.now()}`,
      name: guestName.trim(),
      rating,
      ratingLabel: RATING_LABELS[rating],
      tags: selectedTags,
      message: feedbackText.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setFeedbackList((prev) => [entry, ...prev]);
    setGuestName('');
    setRating(5);
    setSelectedTags([]);
    setFeedbackText('');
    setSubmittedNotice('Thank you for sharing your brew experience with us!');
    showToast('Feedback saved — thank you!');
    setTimeout(() => setSubmittedNotice(''), 4000);
  };

  const activeStar = hoveredRating || rating;

  return (
    <div className="w-full overflow-x-hidden">
      <header className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] flex items-center justify-center bg-warm-cream overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-60 editorial-img"
          style={{ backgroundImage: `url('${heroImg}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-cream/40 via-warm-cream/55 to-warm-cream/70" />
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-3xl">
          <h1 className="font-ornate text-headline-lg-mobile md:text-headline-xl text-[#5C1A1A] mb-md drop-shadow-sm">
            Our Story
          </h1>
          <p className="font-body-lg text-body-lg text-espresso-roast font-medium drop-shadow-sm">
            Bringing small-batch specialty roasts and plant-based comfort to the heart of
            Hyderabad. Sunshine Brew Coffee House is a sanctuary for connection.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-xl px-4 sm:px-6 lg:px-8 space-y-xl md:space-y-[100px]">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 space-y-md">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Roasted With Morning Light
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Founded by locals who craved a space that merged high-end roasting craft with the
              warmth of a neighbor&apos;s living room, Sunshine Brew Coffee House in Jubilee Hills,
              Hyderabad was born. We roast in small batches and source our ingredients locally,
              supporting regional farmers while delivering an exceptional, entirely vegetarian menu.
            </p>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Every cup poured and every plate served is a testament to our commitment to ethical
              dining without compromising on flavor or luxury.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-sm md:gap-md sm:h-[380px] md:h-[400px]">
            <img
              src={narrativeImg1}
              alt="Gourmet vegetarian avocado toast"
              className="w-full h-56 sm:h-full editorial-img rounded-lg ambient-shadow"
            />
            <img
              src={narrativeImg2}
              alt="Friends enjoying coffee at Sunshine Brew Coffee House"
              className="w-full h-56 sm:h-full editorial-img rounded-lg ambient-shadow sm:mt-md"
            />
          </div>
        </section>

        <section className="bg-surface-container-low p-6 sm:p-10 rounded-xl ambient-shadow">
          <div className="text-center max-w-2xl mx-auto mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-sm">Our Values</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Committed to community, inclusivity, and sustainable roasting practices.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            <div className="bg-surface p-md rounded-lg ambient-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#6B1D1D] rounded-full flex items-center justify-center mb-md text-white">
                <span className="material-symbols-outlined text-[32px] icon-fill">eco</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
                100% Vegetarian
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">
                Ethically sourced, purely plant-based culinary excellence that nourishes both body
                and soul.
              </p>
            </div>

            <div className="bg-surface p-md rounded-lg ambient-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#D4A574]/20 rounded-full flex items-center justify-center mb-md text-[#D4A574]">
                <span className="material-symbols-outlined text-[32px] icon-fill">diversity_3</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
                Inclusive Space
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                A safe, welcoming environment for everyone in our community.
              </p>
              <span className="inline-flex items-center gap-1 bg-[#D4A574]/10 text-[#D4A574] px-3 py-1 rounded-full font-label-md text-label-md">
                <span className="material-symbols-outlined text-[16px]">favorite</span> LGBTQ+
                Friendly
              </span>
            </div>

            <div className="bg-surface p-md rounded-lg ambient-shadow flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mb-md text-[#10B981]">
                <span className="material-symbols-outlined text-[32px] icon-fill">
                  volunteer_activism
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-sm">
                Community Led
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                Empowering local voices and supporting regional growers.
              </p>
              <span className="inline-flex items-center gap-1 bg-[#10B981]/10 text-[#10B981] px-3 py-1 rounded-full font-label-md text-label-md">
                <span className="material-symbols-outlined text-[16px]">star</span> Women-Owned
              </span>
            </div>
          </div>
        </section>

        {/* Share Your Brew Experience — Interactive Feedback & Rating */}
        <section className="max-w-3xl mx-auto bg-surface-container-lowest p-6 sm:p-10 rounded-2xl ambient-shadow space-y-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-latte">
              Guestbook &amp; Reviews
            </span>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2 mb-sm">
              Share Your Brew Experience
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Tell us how your cup, plate, and visit felt today.
            </p>
          </div>

          <form onSubmit={handleFeedbackSubmit} className="space-y-6">
            {/* 5-Star Rating Selector */}
            <div className="bg-warm-cream/70 border border-oat-border rounded-2xl p-5 text-center space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                Rate Your Visit
              </p>
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    className="p-1 transition-transform duration-150 hover:scale-110 focus:outline-none"
                    aria-label={`Rate ${star} out of 5: ${RATING_LABELS[star]}`}
                  >
                    <span
                      className={`material-symbols-outlined text-3xl sm:text-4xl transition-colors ${
                        star <= activeStar
                          ? 'icon-fill text-golden-amber'
                          : 'text-outline-variant'
                      }`}
                    >
                      star
                    </span>
                  </button>
                ))}
              </div>
              <p className="font-serif text-lg font-semibold text-[#5C1A1A]">
                {RATING_LABELS[activeStar]}
              </p>
            </div>

            {/* Highlight Tag Pills */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                What stood out? (Select any)
              </p>
              <div className="flex flex-wrap gap-2">
                {HIGHLIGHT_TAGS.map((tag) => {
                  const active = selectedTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleTag(tag)}
                      className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all ${
                        active
                          ? 'bg-[#5C1A1A] text-white border-[#5C1A1A] shadow-xs'
                          : 'bg-warm-cream/60 text-espresso-roast border-oat-border hover:border-[#5C1A1A]/50'
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name & Feedback Message */}
            <div className="space-y-4">
              <div>
                <label
                  className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5"
                  htmlFor="fb-name"
                >
                  Your Name
                </label>
                <input
                  id="fb-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Ananya"
                  className="form-input-soft"
                />
              </div>

              <div>
                <label
                  className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5"
                  htmlFor="fb-msg"
                >
                  Your Feedback
                </label>
                <textarea
                  id="fb-msg"
                  rows={4}
                  required
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share your thoughts on our coffee, food, or atmosphere..."
                  className="form-input-soft resize-none"
                />
              </div>
            </div>

            {submittedNotice && (
              <div className="bg-natural-green/15 border border-natural-green/40 text-espresso-roast rounded-xl px-4 py-3 text-sm font-medium flex items-center gap-2">
                <span className="material-symbols-outlined text-natural-green icon-fill text-[20px]">
                  check_circle
                </span>
                <span>{submittedNotice}</span>
              </div>
            )}

            <div className="text-center pt-1">
              <button
                type="submit"
                className="bg-[#5C1A1A] text-white font-label-md text-sm px-10 py-3.5 rounded-full hover:bg-espresso-roast transition-colors duration-200 shadow-sm"
              >
                Submit Feedback
              </button>
            </div>
          </form>

          {/* Dynamically Rendered Guest Feedback */}
          {feedbackList.length > 0 && (
            <div className="pt-6 border-t border-oat-border space-y-4">
              <h3 className="font-serif text-xl font-bold text-espresso-roast">
                Recent Guest Notes ({feedbackList.length})
              </h3>
              <div className="space-y-3">
                {feedbackList.map((item) => (
                  <div
                    key={item.id}
                    className="bg-warm-cream/60 border border-oat-border rounded-xl p-4 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-espresso-roast">
                          {item.name}
                        </span>
                        <span className="text-xs text-on-surface-variant">· {item.createdAt}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="flex items-center text-golden-amber">
                          {[...Array(item.rating)].map((_, i) => (
                            <span
                              key={i}
                              className="material-symbols-outlined text-[16px] icon-fill"
                            >
                              star
                            </span>
                          ))}
                        </div>
                        <span className="text-xs font-semibold text-[#5C1A1A]">
                          {item.ratingLabel}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-espresso-roast/85 leading-relaxed">{item.message}</p>
                    {Array.isArray(item.tags) && item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-white border border-oat-border text-espresso-roast/80"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
