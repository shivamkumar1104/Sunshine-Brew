import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/formatters';
import emblemLogo from '@/assets/logos/sunshine-brew-emblem.png';

const NAV_ITEMS = [
  { to: '/', label: 'Home', end: true },
  { to: '/products', label: 'Menu' },
  { to: '/about', label: 'Our Story' },
  { to: '/reservations', label: 'Reservations' },
];

export default function Navbar({ onOpenCart }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, isAdmin, signOut } = useAuth();
  const { totals, showToast } = useCart();
  const navigate = useNavigate();

  const handleCartClick = (e) => {
    if (onOpenCart) {
      e.preventDefault();
      onOpenCart();
    }
  };

  const handleProfileClick = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setProfileOpen((v) => !v);
  };

  const displayName = user?.fullName || user?.full_name || user?.email || 'Guest';
  const avatarInitial = (displayName[0] || 'U').toUpperCase();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-oat-border shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 sm:px-6 lg:px-8 py-3 gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src={emblemLogo}
            alt="Sunshine Brew logo"
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover shrink-0 border border-oat-border shadow-sm transition-transform duration-200 group-hover:scale-105"
          />
          <div className="leading-none text-left">
            <span className="font-serif text-lg sm:text-xl font-bold tracking-[0.06em] text-[#5C1A1A] uppercase block whitespace-nowrap">
              Sunshine Brew
            </span>
            <span className="font-headline text-xs sm:text-sm font-semibold tracking-[0.16em] text-espresso-roast/80 block mt-0.5 whitespace-nowrap">
              Coffee House
            </span>
          </div>
        </Link>

        {/* Desktop Nav + Right Action Order: [Cart] [ORDER NOW] [Profile] */}
        <div className="hidden lg:flex items-center gap-7">
          <nav className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-200 py-1 whitespace-nowrap ${
                    isActive
                      ? 'text-[#5C1A1A] border-b-2 border-[#5C1A1A]'
                      : 'text-espresso-roast/80 hover:text-[#5C1A1A]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {isAdmin && (
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-200 py-1 whitespace-nowrap ${
                    isActive
                      ? 'text-[#5C1A1A] border-b-2 border-[#5C1A1A]'
                      : 'text-terracotta-latte hover:text-[#5C1A1A]'
                  }`
                }
              >
                Admin
              </NavLink>
            )}
          </nav>

          <div className="flex items-center gap-4 shrink-0 pl-4 border-l border-oat-border">
            <Link
              to="/cart"
              onClick={handleCartClick}
              className="flex items-center gap-2 text-espresso-roast hover:text-[#5C1A1A] transition-colors duration-200 group whitespace-nowrap"
              aria-label="Open cart"
              title="View Order Cart"
            >
              <span className="relative inline-flex items-center">
                <span className="material-symbols-outlined text-[22px]">shopping_basket</span>
                <span className="absolute -top-1.5 -right-2 bg-[#5C1A1A] text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                  {totals.count}
                </span>
              </span>
              <span className="text-xs font-semibold tracking-wide text-espresso-roast/85 group-hover:text-[#5C1A1A] whitespace-nowrap">
                {formatCurrency(totals.subtotal)}
              </span>
            </Link>

            <button
              onClick={() => navigate('/checkout')}
              className="bg-[#5C1A1A] text-white px-5 py-2.5 rounded-full font-semibold text-xs uppercase tracking-[0.1em] hover:bg-espresso-roast transition-colors duration-200 whitespace-nowrap shadow-sm"
            >
              Order Now
            </button>

            <div className="relative flex items-center shrink-0">
              <button
                type="button"
                onClick={handleProfileClick}
                className={`w-10 h-10 rounded-full border ${
                  user
                    ? 'bg-[#5C1A1A] text-white border-[#5C1A1A]'
                    : 'bg-warm-cream/60 border-oat-border text-espresso-roast hover:text-[#5C1A1A] hover:bg-oat-milk'
                } flex items-center justify-center transition-colors text-xs font-bold uppercase`}
                aria-label={user ? 'Account menu' : 'Sign in'}
                title={user ? user.email : 'Sign in'}
              >
                {user ? avatarInitial : <span className="material-symbols-outlined text-[20px]">person</span>}
              </button>

              {user && profileOpen && (
                <div className="absolute right-0 top-full mt-3 w-64 bg-white border border-oat-border rounded-2xl shadow-lg p-4 z-50 text-left">
                  <div className="pb-2.5 border-b border-oat-border/70">
                    <p className="font-serif text-sm font-bold text-espresso-roast truncate">{displayName}</p>
                    <p className="text-xs text-espresso-roast/65 truncate">{user.email}</p>
                  </div>
                  <div className="pt-2.5 flex flex-col gap-1">
                    <Link
                      to="/account/profile"
                      onClick={() => setProfileOpen(false)}
                      className="text-xs font-medium text-espresso-roast hover:text-[#5C1A1A] hover:bg-warm-cream/70 px-3 py-2 rounded-lg transition-colors"
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/account/orders"
                      onClick={() => setProfileOpen(false)}
                      className="text-xs font-medium text-espresso-roast hover:text-[#5C1A1A] hover:bg-warm-cream/70 px-3 py-2 rounded-lg transition-colors"
                    >
                      My Orders
                    </Link>
                    <Link
                      to="/account/addresses"
                      onClick={() => setProfileOpen(false)}
                      className="text-xs font-medium text-espresso-roast hover:text-[#5C1A1A] hover:bg-warm-cream/70 px-3 py-2 rounded-lg transition-colors"
                    >
                      Saved Addresses
                    </Link>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setProfileOpen(false)}
                        className="text-xs font-semibold text-[#5C1A1A] bg-warm-cream hover:bg-oat-milk px-3 py-2 rounded-lg transition-colors"
                      >
                        Admin Dashboard
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        signOut();
                        setProfileOpen(false);
                        showToast('Signed out');
                      }}
                      className="mt-1 w-full py-2 rounded-full bg-warm-cream hover:bg-oat-milk text-[#5C1A1A] font-semibold text-xs uppercase tracking-wider transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Actions (< lg) */}
        <div className="flex lg:hidden items-center gap-2.5 shrink-0">
          <Link
            to="/cart"
            onClick={handleCartClick}
            className="relative p-2 text-espresso-roast hover:text-[#5C1A1A] transition-colors"
            aria-label="Open cart"
          >
            <span className="material-symbols-outlined text-[22px]">shopping_basket</span>
            <span className="absolute -top-0.5 -right-0.5 bg-[#5C1A1A] text-white text-[10px] font-bold min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center">
              {totals.count}
            </span>
          </Link>

          <Link
            to={user ? '/account/profile' : '/login'}
            className={`w-9 h-9 rounded-full border ${
              user
                ? 'bg-[#5C1A1A] text-white border-[#5C1A1A]'
                : 'bg-warm-cream/60 border-oat-border text-espresso-roast hover:text-[#5C1A1A] hover:bg-oat-milk'
            } flex items-center justify-center transition-colors text-xs font-bold uppercase`}
            aria-label={user ? 'Account' : 'Sign in'}
          >
            {user ? avatarInitial : <span className="material-symbols-outlined text-[20px]">person</span>}
          </Link>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="text-espresso-roast p-1.5 rounded-lg hover:bg-oat-milk transition-colors"
            aria-label="Toggle Menu"
          >
            <span className="material-symbols-outlined text-[26px]">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-oat-border px-4 sm:px-6 py-4 flex flex-col gap-1.5 shadow-md">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                isActive
                  ? 'text-[#5C1A1A] font-semibold py-2.5 px-3 rounded-lg bg-warm-cream text-xs uppercase tracking-[0.12em] whitespace-nowrap'
                  : 'text-espresso-roast/80 hover:bg-warm-cream/60 py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-[0.12em] transition-colors whitespace-nowrap'
              }
            >
              {item.label}
            </NavLink>
          ))}
          {user && (
            <>
              <NavLink
                to="/account/profile"
                onClick={() => setMobileOpen(false)}
                className="text-espresso-roast/80 hover:bg-warm-cream/60 py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-[0.12em]"
              >
                My Profile
              </NavLink>
              <NavLink
                to="/account/orders"
                onClick={() => setMobileOpen(false)}
                className="text-espresso-roast/80 hover:bg-warm-cream/60 py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-[0.12em]"
              >
                My Orders
              </NavLink>
              {isAdmin && (
                <NavLink
                  to="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="text-[#5C1A1A] bg-warm-cream py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-[0.12em]"
                >
                  Admin Dashboard
                </NavLink>
              )}
            </>
          )}
          {!user && (
            <NavLink
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="text-espresso-roast/80 hover:bg-warm-cream/60 py-2.5 px-3 rounded-lg text-xs font-semibold uppercase tracking-[0.12em]"
            >
              Sign In / Create Account
            </NavLink>
          )}
          <button
            onClick={() => {
              setMobileOpen(false);
              navigate('/checkout');
            }}
            className="mt-2 bg-[#5C1A1A] text-white px-5 py-2.5 rounded-full font-semibold text-xs uppercase tracking-[0.1em] hover:bg-espresso-roast transition-colors"
          >
            Order Now · {formatCurrency(totals.subtotal)}
          </button>
          {user && (
            <button
              onClick={() => {
                signOut();
                setMobileOpen(false);
                showToast('Signed out');
              }}
              className="mt-1 py-2.5 rounded-full border border-oat-border text-[#5C1A1A] font-semibold text-xs uppercase tracking-wider hover:bg-warm-cream"
            >
              Sign Out
            </button>
          )}
        </div>
      )}
    </header>
  );
}
