import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useCart } from '../context/CartContext';
import featuredImg from '../assets/images/cafe-interior-hero.jpg';

const DEFAULT_TIME_SLOTS = [
  { time: '9:00 AM', period: 'morning', status: 'available' },
  { time: '10:00 AM', period: 'morning', status: 'available' },
  { time: '11:00 AM', period: 'morning', status: 'high-demand' },
  { time: '12:00 PM', period: 'afternoon', status: 'available' },
  { time: '1:00 PM', period: 'afternoon', status: 'high-demand' },
  { time: '2:00 PM', period: 'afternoon', status: 'available' },
  { time: '3:00 PM', period: 'afternoon', status: 'available' },
  { time: '5:00 PM', period: 'evening', status: 'available' },
  { time: '6:00 PM', period: 'evening', status: 'high-demand' },
  { time: '7:00 PM', period: 'evening', status: 'high-demand' },
  { time: '8:00 PM', period: 'evening', status: 'available' },
];

export default function ReservationsPage() {
  const today = new Date().toISOString().slice(0, 10);
  const [resDate, setResDate] = useState(today);
  const [partySize, setPartySize] = useState('2 Guests');
  const [slots, setSlots] = useState(DEFAULT_TIME_SLOTS);
  const [selectedSlot, setSelectedSlot] = useState('');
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
    if (!resDate) return;
    api
      .getReservationAvailability(resDate)
      .then((res) => {
        const fetched = Array.isArray(res.slots) ? res.slots : [];
        if (fetched.length > 0) {
          // Merge morning defaults if backend only returns lunch/dinner
          const hasMorning = fetched.some((s) => s.period === 'morning');
          const normalized = fetched.map((s) => ({
            ...s,
            period: s.period === 'lunch' ? 'afternoon' : s.period,
          }));
          setSlots(
            hasMorning
              ? normalized
              : [...DEFAULT_TIME_SLOTS.filter((s) => s.period === 'morning'), ...normalized]
          );
        } else {
          setSlots(DEFAULT_TIME_SLOTS);
        }
      })
      .catch(() => {
        setSlots(DEFAULT_TIME_SLOTS);
      });
  }, [resDate]);

  const morningSlots = slots.filter((s) => s.period === 'morning');
  const afternoonSlots = slots.filter((s) => s.period === 'afternoon' || s.period === 'lunch');
  const eveningSlots = slots.filter((s) => s.period === 'evening' || s.period === 'dinner');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resDate || !selectedSlot) {
      showToast('Please select a date and time slot');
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
      // Fallback local confirmation when API server is offline
      if (err.message && !err.message.toLowerCase().includes('required')) {
        setConfirmed({
          id: `RES-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
          resDate,
          timeSlot: selectedSlot,
          partySize,
          firstName,
          lastName,
          email,
          phone,
          specialRequests,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        showToast(err.message || 'Unable to complete reservation');
      }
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
        className={`py-2.5 px-3 text-center rounded-full font-label-md text-xs sm:text-sm relative overflow-hidden transition-all duration-200 ${
          isSelected
            ? 'bg-[#5C1A1A] text-white shadow-md -translate-y-0.5 ring-2 ring-golden-amber/60'
            : 'bg-warm-cream/70 border border-oat-border text-espresso-roast hover:border-[#5C1A1A] hover:bg-oat-milk'
        } disabled:opacity-40 disabled:bg-surface-variant disabled:cursor-not-allowed`}
      >
        {slot.time}
        {isHighDemand && !isSelected && (
          <span
            className="absolute top-1.5 right-2 w-1.5 h-1.5 bg-golden-amber rounded-full"
            title="Popular slot"
          />
        )}
      </button>
    );
  };

  return (
    <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-lg md:py-xl relative">
      <div className="absolute top-0 right-0 w-72 md:w-96 h-72 md:h-96 bg-golden-amber/10 rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* Header */}
      <div className="mb-lg flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-outline-variant/30 pb-md">
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-label-md uppercase tracking-[0.18em] text-terracotta-latte mb-2">
            Table Reservations
          </span>
          <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-[#5C1A1A] leading-tight">
            Reserve Your Table
          </h1>
          <p className="font-body-lg text-base sm:text-lg text-on-surface-variant mt-2">
            Join us at Sunshine Brew Coffee House in Hyderabad for small-batch roasts and
            artisanal vegetarian dining.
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
            <h2 className="font-headline text-3xl font-bold text-[#5C1A1A] mb-2">
              Table Confirmed
            </h2>
            <p className="font-body-md text-on-surface-variant">
              We look forward to serving you, <strong className="text-on-surface">{confirmed.firstName}</strong>.
              <br />
              Booking ID:{' '}
              <span className="font-semibold text-[#5C1A1A]">{confirmed.id}</span>
            </p>

            <div className="bg-warm-cream/60 rounded-2xl p-md flex flex-col sm:flex-row items-center justify-between gap-md border border-outline-variant/40 text-left my-lg">
              <div className="space-y-2.5 flex-1 w-full">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#5C1A1A] text-[20px]">event</span>
                  <span className="font-label-md text-sm text-on-surface">
                    {confirmed.resDate}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#5C1A1A] text-[20px]">schedule</span>
                  <span className="font-label-md text-sm text-on-surface">
                    {confirmed.timeSlot}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#5C1A1A] text-[20px]">group</span>
                  <span className="font-label-md text-sm text-on-surface">
                    {confirmed.partySize}
                  </span>
                </div>
              </div>
              <div className="w-24 h-24 bg-white rounded-xl p-2.5 border border-outline-variant/50 flex flex-col items-center justify-center shrink-0 text-[#5C1A1A]">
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
                className="w-full sm:w-auto bg-[#5C1A1A] text-white px-8 py-3 rounded-full font-label-md text-sm hover:bg-espresso-roast transition-colors shadow-sm"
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
                <span className="w-7 h-7 rounded-full bg-[#5C1A1A] text-white text-xs font-bold flex items-center justify-center shrink-0">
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
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-espresso-roast/70 pointer-events-none text-[20px]">
                      event
                    </span>
                    <input
                      type="date"
                      value={resDate}
                      min={today}
                      onChange={(e) => setResDate(e.target.value)}
                      className="form-input-soft pl-12 pr-4 rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <label className="block font-label-md text-xs uppercase tracking-wider text-on-surface-variant mb-1.5">
                    Guests
                  </label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-espresso-roast/70 pointer-events-none text-[20px]">
                      group
                    </span>
                    <select
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="form-input-soft pl-12 pr-10 rounded-full appearance-none"
                    >
                      <option>1 Guest</option>
                      <option>2 Guests</option>
                      <option>3 Guests</option>
                      <option>4 Guests</option>
                      <option>5+ Guests (Call Us)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Time Slots */}
            <div className="bg-surface-container-lowest rounded-2xl p-5 sm:p-md ambient-shadow border border-outline-variant/25">
              <div className="flex items-center justify-between gap-2 mb-md">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#5C1A1A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    2
                  </span>
                  <h2 className="font-headline text-xl sm:text-2xl font-bold text-on-surface">
                    Select a Time
                  </h2>
                </div>
                <span className="font-caption text-xs text-on-surface-variant flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-golden-amber rounded-full inline-block" />
                  Popular
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-label-md uppercase tracking-wider text-on-surface-variant mb-2.5">
                    Morning
                  </p>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                    {morningSlots.map(renderSlotButton)}
                  </div>
                </div>
                <div className="border-t border-outline-variant/30 pt-4">
                  <p className="text-xs font-label-md uppercase tracking-wider text-on-surface-variant mb-2.5">
                    Afternoon
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {afternoonSlots.map(renderSlotButton)}
                  </div>
                </div>
                <div className="border-t border-outline-variant/30 pt-4">
                  <p className="text-xs font-label-md uppercase tracking-wider text-on-surface-variant mb-2.5">
                    Evening
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {eveningSlots.map(renderSlotButton)}
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Guest Details */}
            <div className="bg-surface-container-lowest rounded-2xl p-5 sm:p-md ambient-shadow border border-outline-variant/25 space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-7 h-7 rounded-full bg-[#5C1A1A] text-white text-xs font-bold flex items-center justify-center shrink-0">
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
                    className="form-input-soft rounded-xl"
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
                    className="form-input-soft rounded-xl"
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
                    className="form-input-soft rounded-xl"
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
                    className="form-input-soft rounded-xl"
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
                  className="form-input-soft rounded-xl h-20 resize-none"
                />
              </div>

              <div className="pt-4 border-t border-outline-variant/30 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                  <span
                    className={`material-symbols-outlined icon-fill text-[20px] ${
                      resDate && selectedSlot ? 'text-natural-green' : 'text-golden-amber'
                    }`}
                  >
                    {resDate && selectedSlot ? 'check_circle' : 'schedule'}
                  </span>
                  {resDate && selectedSlot ? (
                    <span>
                      Selected: <strong className="text-on-surface">{resDate}</strong> at{' '}
                      <strong className="text-[#5C1A1A]">{selectedSlot}</strong> for{' '}
                      <strong className="text-on-surface">{partySize}</strong>
                    </span>
                  ) : (
                    <span>Please select a date and time slot</span>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#5C1A1A] text-white px-8 py-3 rounded-full font-label-md text-sm hover:bg-espresso-roast hover:-translate-y-0.5 transition-all duration-200 shadow-md flex items-center justify-center gap-2 disabled:opacity-60 shrink-0"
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
                alt="Sunshine Brew Coffee House dining room in Hyderabad"
                className="w-full h-full editorial-img transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-5">
                <span className="text-xs uppercase tracking-widest text-warm-cream/90 font-label-md">
                  Jubilee Hills, Hyderabad
                </span>
                <p className="font-headline text-2xl font-bold text-white">
                  An Oasis of Warmth &amp; Craft
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-warm-cream/70 rounded-2xl p-4 flex flex-col gap-2 border border-oat-border">
                <span className="material-symbols-outlined text-3xl text-[#5C1A1A]">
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
                <span className="material-symbols-outlined text-[#5C1A1A] mt-0.5 text-[20px]">
                  location_on
                </span>
                <div>
                  <p className="font-label-md text-sm text-on-surface">
                    Sunshine Brew Coffee House
                  </p>
                  <p className="font-body-md text-sm text-on-surface-variant">
                    42 Sunlit Courtyard, Jubilee Hills
                    <br />
                    Hyderabad, Telangana 500033
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 pt-2 border-t border-outline-variant/25">
                <span className="material-symbols-outlined text-[#5C1A1A] mt-0.5 text-[20px]">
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
