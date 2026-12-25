import React, { useState } from 'react';
import { api } from '../api';
import { useCart } from '../context/CartContext';
import heroImg from '../assets/images/avocado-toast-latte.jpg';
import narrativeImg1 from '../assets/images/avocado-toast-floral.jpg';
import narrativeImg2 from '../assets/images/friends-coffee-house.jpg';

export default function AboutPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useCart();

  const handleContact = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.sendContact({ name, email, message });
      showToast(res.message || 'Message sent successfully!');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      showToast(err.message || 'Could not send message');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <header className="relative w-full h-[380px] sm:h-[460px] md:h-[520px] flex items-center justify-center bg-surface-container overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-65"
          style={{ backgroundImage: `url('${heroImg}')` }}
        />
        <div className="absolute inset-0 bg-surface/40" />
        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-3xl">
          <h1 className="font-ornate text-headline-lg-mobile md:text-headline-xl text-[#6B1D1D] mb-md">
            Our Story
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Bringing small-batch specialty roasts and plant-based comfort to the heart of Patna.
            Sunshine Brew Coffee House is a sanctuary for connection.
          </p>
        </div>
      </header>

      <main className="max-w-screen-2xl mx-auto py-xl px-margin-mobile md:px-margin-desktop space-y-xl md:space-y-[100px]">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-5 space-y-md">
            <h2 className="font-headline-lg text-headline-lg text-on-surface">
              Roasted With Morning Light
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Founded by locals who craved a space that merged high-end roasting craft with the
              warmth of a neighbor&apos;s living room, Sunshine Brew Coffee House was born. We
              roast in small batches and source our ingredients locally, supporting regional farmers
              while delivering an exceptional, entirely vegetarian menu.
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
              className="w-full h-56 sm:h-full object-cover rounded-lg ambient-shadow"
            />
            <img
              src={narrativeImg2}
              alt="Friends enjoying coffee at Sunshine Brew Coffee House"
              className="w-full h-56 sm:h-full object-cover rounded-lg ambient-shadow sm:mt-md"
            />
          </div>
        </section>

        <section className="bg-surface-container-low p-margin-mobile md:p-margin-desktop rounded-xl ambient-shadow">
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

        <section className="max-w-3xl mx-auto bg-surface-container-lowest p-margin-mobile md:p-margin-desktop rounded-xl ambient-shadow">
          <div className="text-center mb-lg">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-sm">Get in Touch</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Have a question or want to collaborate? We&apos;d love to hear from you.
            </p>
          </div>
          <form onSubmit={handleContact} className="space-y-md">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="c-name">
                  Name
                </label>
                <input
                  id="c-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F5E6D3]/30 border-0 border-b-2 border-outline-variant focus:border-[#6B1D1D] focus:ring-0 px-4 py-3 rounded-t-md transition-colors font-body-md text-on-surface"
                />
              </div>
              <div className="space-y-xs">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="c-email">
                  Email
                </label>
                <input
                  id="c-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#F5E6D3]/30 border-0 border-b-2 border-outline-variant focus:border-[#6B1D1D] focus:ring-0 px-4 py-3 rounded-t-md transition-colors font-body-md text-on-surface"
                />
              </div>
            </div>
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="c-msg">
                Message
              </label>
              <textarea
                id="c-msg"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-[#F5E6D3]/30 border-0 border-b-2 border-outline-variant focus:border-[#6B1D1D] focus:ring-0 px-4 py-3 rounded-t-md transition-colors font-body-md text-on-surface resize-none"
              />
            </div>
            <div className="text-center pt-sm">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#6B1D1D] text-white font-label-md text-label-md px-xl py-sm rounded-full hover:bg-primary transition-colors duration-200 disabled:opacity-60"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
