import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';
import featuredImg from '../assets/images/cafe-interior-hero.jpg';

export default function ReservationsPage() {
  const today = new Date().toISOString().slice(0, 10);
  const [resDate, setResDate] = useState(today);
  const [partySize, setPartySize] = useState('2 Guests');
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState('1:00 PM');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);
  const { showToast } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    api
      .getReservationAvailability(resDate)
      .then((res) => {
        const fetched = res.slots || [];
        setSlots(fetched);
        if (!fetched.some((s) => s.time === selectedSlot && s.status !== 'unavailable')) {
          const firstAvail = fetched.find((s) => s.status !== 'unavailable');
          if (firstAvail) setSelectedSlot(firstAvail.time);
        }
      })
      .catch(() => {});
  }, [resDate]);

  const lunchSlots = slots.filter((s) => s.period === 'lunch');
  const dinnerSlots = slots.filter((s) => s.period === 'dinner');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedSlot) {
      showToast('Please select an available time slot');
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.createReservation({
        resDate,
        timeSlot: selectedSlot,
        partySize,
        firstName,
        lastName,
        email,
        phone,
        specialRequests,
      });
      setConfirmed(res.reservation);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      showToast(err.message || 'Unable to complete reservation');
    } finally {
      setSubmitting(false);
    }
  };

  const renderSlotButton = (slot) => {
    const isDisabled = slot.status === 'unavailable';
    const isSelected = selectedSlot === slot.time;
    const isHighDemand = slot.status === 'high-demand';

    return (
      <button
        key={slot.time}
        type="button"
        disabled={isDisabled}
        onClick={() => setSelectedSlot(slot.time)}
        className={`py-2.5 px-2 text-center rounded-xl font-label-md text-xs sm:text-sm relative overflow-hidden transition-all duration-200 ${
          isSelected
            ? 'bg-coffee-brown text-white shadow-md -translate-y-0.5 ring-2 ring-sunshine-gold/60'
            : 'bg-surface-container-low/70 border border-outline-variant/60 text-on-surface hover:border-coffee-brown hover:bg-warm-cream/40'
        } disabled:opacity-40 disabled:bg-surface-variant disabled:cursor-not-allowed`}
      >
        {slot.time}
        {isHighDemand && !isSelected && (
          <span
            className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-sunshine-gold rounded-full"
            title="High demand"
          />
        )}
      </button>
    );
  };

  return (
    <main className="flex-grow w-full max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop py-lg md:py-xl relative">
      <div className="absolute top-0 right-0 w-72 md:w-96 h-72 md:h-96 bg-sunshine-gold/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Header */}
      <div className="mb-lg flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-outline-variant/30 pb-md">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-label-md uppercase tracking-[0.18em] text-sunshine-gold mb-2">
            Table Reservations
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-coffee-brown leading-tight">
            Reserve Your Table
          </h1>
          <p className="font-body-lg text-base sm:text-lg text-on-surface-variant mt-2">
            Join us at Sunshine Brew Coffee House for small-batch roasts and artisanal vegetarian
            dining.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-natural-green font-label-md text-xs sm:text-sm bg-natural-green/10 border border-natural-green/30 px-4 py-2 rounded-full shrink-0">
          <span className="material-symbols-outlined icon-fill text-[18px]">eco</span>
          <span>100% Plant-Based Kitchen</span>
        </div>
      </div>

      {confirmed ? (
        <div className="flex flex-col items-center justify-center py-lg min-h-[480px]">
          <div className="bg-surface-container-lowest rounded-3xl p-6 sm:p-lg max-w-xl w-full text-center ambient-shadow border border-outline-variant/30">
            <div className="w-16 h-16 bg-natural-green/15 rounded-full flex items-center justify-center mx-auto mb-md">
              <span className="material-symbols-outlined text-4xl text-natural-green icon-fill">
                check_circle
              </span>
            </div>
            <h2 className="font-headline text-3xl font-bold text-coffee-brown mb-2">
              Table Confirmed
            </h2>
            <p className="font-body-md text-on-surface-variant">
              We look forward to serving you, <strong className="text-on-surface">{confirmed.firstName}</strong>.
              <br />
              Booking ID:{' '}
              <span className="font-semibold text-coffee-brown">{confirmed.id}</span>
            </p>

            <div className="bg-warm-cream/40 rounded-2xl p-md flex flex-col sm:flex-row items-center justify-between gap-md border border-outline-variant/40 text-left my-lg">
              <div className="space-y-2.5 flex-1 w-full">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-coffee-brown text-[20px]">event</span>
                  <span className="font-label-md text-sm text-on-surface">
                    {confirmed.resDate}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-coffee-brown text-[20px]">schedule</span>
                  <span className="font-label-md text-sm text-on-surface">
                    {confirmed.timeSlot}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-coffee-brown text-[20px]">group</span>
                  <span className="font-label-md text-sm text-on-surface">
                    {confirmed.partySize}
                  </span>
                </div>
              </div>
              <div className="w-24 h-24 bg-white rounded-xl p-2.5 border border-outline-variant/50 flex flex-col items-center justify-center shrink-0 text-coffee-brown">
                <span className="material-symbols-outlined text-5xl">qr_code_2</span>
                <span className="text-[10px] font-label-md uppercase tracking-wider mt-0.5">
                  Check-in
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setConfirmed(null)}
                className="w-full sm:w-auto bg-surface-container-high text-on-surface px-6 py-3 rounded-full font-label-md text-sm hover:bg-surface-variant transition-colors"
              >
                Book Another Table
              </button>
              <button
                onClick={() => navigate('/menu')}
                className="w-full sm:w-auto bg-coffee-brown text-white px-8 py-3 rounded-full font-label-md text-sm hover:bg-primary transition-colors shadow-sm"
              >
                Explore Menu
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
          {/* Reservation Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 flex flex-col gap-md">
            {/* Step 1: Date & Guests */}
            <div className="bg-surface-container-lowest rounded-2xl p-5 sm:p-md ambient-shadow border border-outline-variant/25">
              <div className="flex items-center gap-3 mb-md">
                <span className="w-7 h-7 rounded-full bg-coffee-brown text-white text-xs font-bold flex items-center justify-center shrink-0">
                  1
                </span>
                <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                  Date &amp; Party Size
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={resDate}
                      min={today}
                      onChange={(e) => setResDate(e.target.value)}
                      className="form-input-soft pl-10 rounded-lg"
                    />
                    <span className="material-symbols-outlined absolute left-3 top-3 text-coffee-brown/70 pointer-events-none text-[20px]">
                      event
                    </span>
                  </div>
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Guests
                  </label>
                  <div className="relative">
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="form-input-soft pl-10 rounded-lg appearance-none"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests (Call Us)</option>
                    </select>
                    <span className="material-symbols-outlined absolute left-3 top-3 text-coffee-brown/70 pointer-events-none text-[20px]">
                      group
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Time Slots */}
            <div className="bg-surface-container-lowest rounded-2xl p-5 sm:p-md ambient-shadow border border-outline-variant/25">
              <div className="flex items-center justify-between gap-2 mb-md">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-coffee-brown text-white text-xs font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                    Select a Time
                  </h2>
                </div>
                <span className="font-caption text-xs text-on-surface-variant flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-sunshine-gold rounded-full inline-block" />
                  Popular
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-label-md uppercase tracking-wider text-on-surface-variant mb-2">
                    Afternoon
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                    {lunchSlots.map(renderSlotButton)}
                  </div>
                </div>
                <div className="border-t border-outline-variant/30 pt-4">
                  <p className="text-xs font-label-md uppercase tracking-wider text-on-surface-variant mb-2">
                    Evening
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                    {dinnerSlots.map(renderSlotButton)}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Guest Details */}
            <div className="bg-surface-container-lowest rounded-2xl p-5 sm:p-md ambient-shadow border border-outline-variant/25 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-7 rounded-full bg-coffee-brown text-white text-xs font-bold flex items-center justify-center shrink-0">
                  3
                </span>
                <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                  Guest Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First name"
                    className="form-input-soft rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Last name"
                    className="form-input-soft rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <div>
                  <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="form-input-soft rounded-lg"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 72078 79056"
                    className="form-input-soft rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                  Special Requests (Optional)
                </label>
                <textarea
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Window seat, celebration, or dietary notes..."
                  className="form-input-soft rounded-lg h-20 resize-none"
                />
              </div>

              <div className="pt-4 border-t border-outline-variant/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span className="material-symbols-outlined text-natural-green icon-fill text-[20px]">
                    check_circle
                  </span>
                  <span>
                    Selected: <strong className="text-on-surface">{resDate}</strong> at{' '}
                    <strong className="text-coffee-brown">{selectedSlot || '—'}</strong>
                  </span>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-coffee-brown text-white px-8 py-3 rounded-full font-label-md text-sm hover:bg-primary hover:-translate-y-0.5 transition-all duration-200 shadow-md flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {submitting ? 'Confirming...' : 'Confirm Reservation'}
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>
              </div>
            </div>
          </form>

          {/* Venue Sidebar */}
          <aside className="lg:col-span-5 flex flex-col gap-md lg:sticky lg:top-24">
            <div className="rounded-2xl overflow-hidden h-56 sm:h-64 ambient-shadow relative group">
              <img
                src={featuredImg}
                alt="Sunshine Brew Coffee House dining room"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-xs uppercase tracking-widest text-warm-cream/90 font-label-md">
                  Boring Road, Patna
                </span>
                <p className="font-headline text-2xl font-bold text-white">
                  An Oasis of Warmth &amp; Craft
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-warm-cream/50 rounded-2xl p-4 flex flex-col gap-2 border border-outline-variant/25">
                <span className="material-symbols-outlined text-3xl text-coffee-brown">
                  local_cafe
                </span>
                <h3 className="font-label-md text-sm text-on-surface">Craft Beverages</h3>
                <p className="font-caption text-xs text-on-surface-variant">
                  Artisanal pour-overs &amp; single-origin brews.
                </p>
              </div>
              <div className="bg-natural-green/10 rounded-2xl p-4 flex flex-col gap-2 border border-natural-green/25">
                <span className="material-symbols-outlined text-3xl text-natural-green">
                  bakery_dining
                </span>
                <h3 className="font-label-md text-sm text-on-surface">Fresh Daily</h3>
                <p className="font-caption text-xs text-on-surface-variant">
                  House-baked sourdough &amp; vegan pastries.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/25 ambient-shadow space-y-4">
              <h3 className="font-headline text-xl font-bold text-on-surface">Visit Us</h3>
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-coffee-brown mt-0.5 text-[20px]">
                  location_on
                </span>
                <div>
                  <p className="font-label-md text-sm text-on-surface">
                    Sunshine Brew Coffee House
                  </p>
                  <p className="font-body-md text-sm text-on-surface-variant">
                    Boring Road, Patna, Bihar 800001
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-2 border-t border-outline-variant/25">
                <span className="material-symbols-outlined text-coffee-brown mt-0.5 text-[20px]">
                  schedule
                </span>
                <ul className="font-body-md text-sm text-on-surface-variant space-y-1.5 w-full">
                  <li className="flex justify-between">
                    <span>Mon – Thu</span>
                    <span>11:00 AM – 9:00 PM</span>
                  </li>
                  <li className="flex justify-between font-semibold text-on-surface">
                    <span>Fri – Sat</span>
                    <span>11:00 AM – 11:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Sunday</span>
                    <span>10:00 AM – 8:00 PM</span>
                  </li>
                </ul>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
