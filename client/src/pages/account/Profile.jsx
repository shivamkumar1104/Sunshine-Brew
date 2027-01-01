import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';

export default function Profile() {
  const { user, role, isAdmin, signOut } = useAuth();
  const { showToast } = useCart();
  const [fullName, setFullName] = useState(user?.fullName || user?.full_name || '');
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    showToast('Profile preferences updated');
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-oat-border pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
            Account
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C1A1A]">My Profile</h1>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant={isAdmin ? 'amber' : 'neutral'}>{role || 'user'}</Badge>
          {isAdmin && (
            <Link to="/admin">
              <Button variant="primary" size="sm">Admin Panel</Button>
            </Link>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <nav className="bg-white rounded-3xl border border-oat-border p-4 space-y-1 h-fit">
          <Link
            to="/account/profile"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#5C1A1A] text-white text-sm font-medium"
          >
            <span className="material-symbols-outlined text-[18px]">person</span>
            Profile
          </Link>
          <Link
            to="/account/orders"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-espresso-roast/80 hover:bg-warm-cream text-sm font-medium"
          >
            <span className="material-symbols-outlined text-[18px]">receipt_long</span>
            Orders
          </Link>
          <Link
            to="/account/addresses"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-espresso-roast/80 hover:bg-warm-cream text-sm font-medium"
          >
            <span className="material-symbols-outlined text-[18px]">location_on</span>
            Addresses
          </Link>
          <button
            type="button"
            onClick={() => signOut()}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-red-700 hover:bg-red-50 text-sm font-medium text-left"
          >
            <span className="material-symbols-outlined text-[18px]">logout</span>
            Sign Out
          </button>
        </nav>

        <form
          onSubmit={handleSave}
          className="md:col-span-2 bg-white rounded-3xl border border-oat-border p-6 shadow-sm space-y-4"
        >
          <h2 className="font-serif text-xl font-bold text-espresso-roast">Personal Details</h2>
          <Input
            id="profile-name"
            label="Full Name"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              setSaved(false);
            }}
          />
          <Input
            id="profile-email"
            label="Email Address"
            type="email"
            value={user?.email || ''}
            disabled
          />
          {saved && (
            <p className="text-xs font-medium text-natural-green">Profile saved.</p>
          )}
          <Button type="submit" variant="primary" size="md">
            Save Changes
          </Button>
        </form>
      </div>
    </section>
  );
}
