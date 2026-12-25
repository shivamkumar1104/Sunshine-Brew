import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';

import { DEFAULT_MENU_ITEMS, getCustomMenuItems } from '../data/defaultMenu';
import heroImage from '../assets/images/cafe-interior-hero.jpg';
import matchaImg from '../assets/images/matcha-latte.jpg';
import toastLatteImg from '../assets/images/avocado-toast-latte.jpg';
import toastFloralImg from '../assets/images/avocado-toast-floral.jpg';
import friendsImg from '../assets/images/friends-coffee-house.jpg';
import slide1 from '../assets/images/hero-slider/slide-1.jpg';
import slide2 from '../assets/images/hero-slider/slide-2.png';
import slide3 from '../assets/images/hero-slider/slide-3.jpg';
import slide4 from '../assets/images/hero-slider/slide-4.jpg';

const HERO_SLIDES = [slide1, slide2, slide3, slide4];

const FALLBACK_PRODUCTS = [
  {
    id: 'golden-hour-latte',
    name: 'Golden Hour Honey Latte',
    category: 'Signature Brew',
    description:
      'Double shot of house espresso steamed with velvety oat milk, wildflower honey, and a whisper of Ceylon cinnamon.',
    price_inr: 290,
    image_url: toastLatteImg,
  },
  {
    id: 'ceremonial-matcha',
    name: 'Ceremonial Matcha Latte',
    category: 'Tea & Elixirs',
    description:
      'First-harvest Uji matcha whisked smooth to order and poured gently over silky micro-foamed milk.',
    price_inr: 320,
    image_url: matchaImg,
  },
  {
    id: 'avocado-tartine',
    name: 'Garden Avocado Tartine',
    category: 'Bakery & Kitchen',
    description:
      'Country sourdough layered with smashed avocado, toasted sesame, pickled shallots, and edible garden blossoms.',
    price_inr: 410,
    image_url: toastFloralImg,
  },
  {
    id: 'single-origin-pour',
    name: 'Single-Origin Pour Over',
    category: 'Filter Coffee',
    description:
      'Hand-poured Chikmagalur micro-lot with tasting notes of toasted hazelnut, blood orange, and warm caramel.',
    price_inr: 260,
    image_url: heroImage,
  },
  {
    id: 'terracotta-cold-brew',
    name: 'Spiced Orange Cold Brew',
    category: 'Iced Espresso',
    description:
      '18-hour slow-steeped dark roast brightened with burnt orange peel, demerara syrup, and cracked cardamom.',
    price_inr: 280,
    image_url: friendsImg,
  },
  {
    id: 'brown-butter-bun',
    name: 'Cardamom Morning Bun',
    category: 'Bakery & Kitchen',
    description:
      'Flaky laminated pastry braided with freshly ground green cardamom, muscovado sugar, and flaky sea salt.',
    price_inr: 220,
    image_url: toastLatteImg,
  },
];

const TESTIMONIALS = [
  {
    quote:
      'The Golden Hour Latte is hands down the warmest cup in the city. The sunlit tables and gentle jazz make it my favorite Saturday ritual.',
    author: 'Ananya Rao',
    role: 'Local Regular',
    rating: 5,
  },
  {
    quote:
      'Every single bean tastes intentional. You can genuinely tell they roast in small batches and care about the farmers behind each harvest.',
    author: 'Kabir Mehta',
    role: 'Specialty Coffee Enthusiast',
    rating: 5,
  },
  {
    quote:
      'Came for the pour-over, stayed for the sourdough avocado tartine and welcoming community vibe. Feels like a warm hug in café form.',
    author: 'Maya Nair',
    role: 'Architect & Remote Worker',
    rating: 5,
  },
];

const STORY_PILLARS = [
  {
    icon: 'spa',
    title: 'Direct-Trade Beans',
    text: 'Partnered directly with high-altitude family estates for transparent, seasonal harvests.',
  },
  {
    icon: 'local_fire_department',
    title: 'Roasted Weekly',
    text: 'Small-batch drum roasting every Tuesday ensures peak sweetness and floral aromatics.',
  },
  {
    icon: 'eco',
    title: '100% Plant-Forward',
    text: 'Every plate in our bakery and kitchen is thoughtfully crafted with local seasonal produce.',
  },
];

function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [featured, setFeatured] = useState(FALLBACK_PRODUCTS);
  const [addedId, setAddedId] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let active = true;
    api
      .getMenu()
      .then((res) => {
        if (active && Array.isArray(res.items) && res.items.length >= 1) {
          setFeatured(res.items.slice(0, 6));
        }
      })
      .catch(() => {
        if (active) {
          const combined = [...getCustomMenuItems(), ...DEFAULT_MENU_ITEMS];
          setFeatured(combined.slice(0, 6));
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const handleAdd = (item) => {
    addItem(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId((curr) => (curr === item.id ? null : curr)), 1200);
  };

  return (
    <main className="w-full overflow-x-hidden bg-warm-cream text-espresso-roast">
      {/* 3. Hero Section — Full-Width Centered Layout with Edge-to-Edge Sliding Background */}
      <section className="relative w-full min-h-[calc(100vh-72px)] max-h-[820px] flex flex-col justify-center overflow-hidden bg-warm-cream">
        {/* Sliding Background Images (0.65 opacity) */}
        <div
          className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0 opacity-[0.65]"
          aria-hidden="true"
        >
          <div
            className="flex h-full w-full transition-transform duration-1000 ease-in-out will-change-transform"
            style={{ transform: `translateX(-${activeSlide * 100}%)` }}
          >
            {HERO_SLIDES.map((src, idx) => (
              <div key={idx} className="w-full min-w-full h-full shrink-0">
                <img
                  src={src}
                  alt=""
                  className="w-full h-full editorial-img object-center"
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-warm-cream/55 via-warm-cream/65 to-warm-cream/75" />
        </div>

        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 flex flex-col items-center text-center">
          <div className="w-full flex flex-col items-center gap-6">
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.12] tracking-tight text-espresso-roast max-w-2xl drop-shadow-sm">
              Mornings brewed warm, slow, and golden.
            </h1>

            <p className="text-base sm:text-lg text-espresso-roast/90 leading-relaxed max-w-xl font-medium">
              Discover single-origin roasts, velvety lattes, and seasonal plant-forward plates —
              crafted fresh each morning in our sunlit neighborhood café.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-1 w-full sm:w-auto">
              <button
                onClick={() => navigate('/ordering')}
                className="bg-golden-amber text-espresso-roast font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full hover:bg-terracotta-latte hover:text-warm-cream transition-all duration-200 inline-flex items-center gap-2 shadow-sm"
              >
                Order Now
                <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
              </button>
              <a
                href="#featured-menu"
                className="border border-espresso-roast bg-warm-cream/60 backdrop-blur-xs text-espresso-roast font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full hover:bg-espresso-roast hover:text-warm-cream transition-all duration-200"
              >
                Explore Menu
              </a>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 pt-5 border-t border-espresso-roast/20 w-full max-w-md text-sm">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-golden-amber">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className="material-symbols-outlined text-[18px] icon-fill"
                    >
                      star
                    </span>
                  ))}
                </div>
                <p className="text-xs text-espresso-roast/85 mt-1">
                  <strong className="text-espresso-roast">4.8/5</strong> from 1,200+ guests
                </p>
              </div>
              <div className="hidden sm:block h-8 w-px bg-espresso-roast/20" />
              <div className="flex flex-col items-center">
                <p className="font-semibold text-espresso-roast">Roasted Daily</p>
                <p className="text-xs text-espresso-roast/85 mt-0.5">Direct-trade Indian estates</p>
              </div>
            </div>
          </div>

          {/* Subtle Slide Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {HERO_SLIDES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`Show background slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeSlide === idx
                    ? 'w-6 bg-[#5C1A1A]'
                    : 'w-2 bg-espresso-roast/30 hover:bg-espresso-roast/50'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Menu / Products Grid */}
      <section
        id="featured-menu"
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-oat-border/70"
      >
        <Reveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-latte">
                House Favorites
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-roast mt-2">
                Featured Menu
              </h2>
            </div>
            <button
              onClick={() => navigate('/menu')}
              className="self-start md:self-auto text-sm font-semibold text-espresso-roast hover:text-terracotta-latte inline-flex items-center gap-1.5 transition-colors duration-200 border-b border-espresso-roast/30 hover:border-terracotta-latte pb-0.5"
            >
              View full menu
              <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featured.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 60}>
              <article className="soft-card overflow-hidden flex flex-col h-full">
                <div className="relative aspect-[4/3] overflow-hidden bg-warm-cream">
                  <img
                    src={item.image_url || toastLatteImg}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 bg-terracotta-latte text-warm-cream text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full">
                    {item.category}
                  </span>
                </div>

                <div className="p-6 flex flex-col flex-1 gap-3">
                  <h3 className="font-serif text-xl font-bold text-espresso-roast leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-sm text-espresso-roast/75 leading-relaxed flex-1">
                    {item.description}
                  </p>

                  <div className="pt-4 mt-2 border-t border-oat-border flex items-center justify-between gap-4">
                    <span className="font-serif text-xl font-bold text-espresso-roast">
                      ₹{item.price_inr}
                    </span>
                    <button
                      onClick={() => handleAdd(item)}
                      className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 inline-flex items-center gap-1 ${
                        addedId === item.id
                          ? 'bg-espresso-roast text-warm-cream'
                          : 'bg-golden-amber text-espresso-roast hover:bg-terracotta-latte hover:text-warm-cream'
                      }`}
                    >
                      {addedId === item.id ? (
                        <>
                          <span className="material-symbols-outlined text-[16px]">check</span>
                          Added
                        </>
                      ) : (
                        '+ Add'
                      )}
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. Brand Story / Highlight Band — Alternating Split */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-oat-border/70">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="bg-oat-milk border border-oat-border rounded-2xl p-4 sm:p-5">
              <div className="overflow-hidden rounded-xl aspect-[4/3]">
                <img
                  src={friendsImg}
                  alt="Friends enjoying artisanal coffee at Sunshine Brew"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6 order-1 lg:order-2 flex flex-col gap-6" delay={80}>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-latte">
              Our Craft
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-roast leading-tight">
              Thoughtfully sourced, roasted for warmth.
            </h2>
            <p className="text-base text-espresso-roast/75 leading-relaxed">
              Every cup at Sunshine Brew starts in the misty hills of Chikmagalur and Coorg. We
              roast in small, attentive batches to highlight natural chocolate, honey, and citrus
              notes — creating a cozy gathering place built around slow conversation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {STORY_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="bg-oat-milk border border-oat-border rounded-2xl p-4 flex flex-col gap-2"
                >
                  <div className="w-9 h-9 rounded-full bg-terracotta-latte/15 text-terracotta-latte flex items-center justify-center">
                    <span className="material-symbols-outlined text-[18px]">{pillar.icon}</span>
                  </div>
                  <h4 className="font-serif text-sm font-bold text-espresso-roast">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-espresso-roast/70 leading-relaxed">{pillar.text}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={() => navigate('/about')}
                className="border border-espresso-roast text-espresso-roast font-semibold text-sm px-7 py-3 rounded-full hover:bg-espresso-roast hover:text-warm-cream transition-all duration-200"
              >
                Read Our Story
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Testimonials / Social Proof — 3-Column Row */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-24 border-t border-oat-border/70">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-latte">
              Loved by Our Neighborhood
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-roast mt-2">
              Words from the table
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.author} delay={idx * 70}>
              <div className="soft-card p-7 flex flex-col justify-between gap-6 h-full">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-0.5 text-golden-amber" aria-label="5 out of 5 stars">
                    {[...Array(t.rating)].map((_, i) => (
                      <span
                        key={i}
                        className="material-symbols-outlined text-[20px] icon-fill"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-serif italic text-base sm:text-lg text-espresso-roast leading-relaxed">
                    “{t.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-oat-border">
                  <p className="font-semibold text-sm text-espresso-roast">{t.author}</p>
                  <p className="text-xs text-espresso-roast/65 mt-0.5">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}
