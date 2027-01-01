import React, { useState } from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import Sidebar from '@/components/layout/Sidebar';
import { useAuth } from '@/context/AuthContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: 'dashboard', end: true },
  { to: '/admin/products', label: 'Products', icon: 'inventory_2' },
  { to: '/admin/products/new', label: 'Add Product', icon: 'add_box' },
  { to: '/admin/orders', label: 'Orders', icon: 'receipt_long' },
  { to: '/admin/customers', label: 'Customers', icon: 'group' },
  { to: '/admin/coupons', label: 'Coupons', icon: 'confirmation_number' },
  { to: '/admin/settings', label: 'Settings', icon: 'settings' },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-warm-cream/60 flex">
      <Sidebar
        title="Admin Panel"
        items={ADMIN_NAV}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        footer={
          <div className="flex flex-col gap-2">
            <Link
              to="/"
              className="flex items-center gap-2 text-xs font-semibold text-espresso-roast/75 hover:text-[#5C1A1A] px-2 py-1.5 rounded-lg"
            >
              <span className="material-symbols-outlined text-[18px]">storefront</span>
              View Storefront
            </Link>
            <button
              type="button"
              onClick={() => {
                signOut();
                navigate('/login');
              }}
              className="flex items-center gap-2 text-xs font-semibold text-[#5C1A1A] hover:bg-warm-cream px-2 py-1.5 rounded-lg text-left"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Sign Out
            </button>
          </div>
        }
      />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b border-oat-border px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-espresso-roast hover:bg-oat-milk"
              aria-label="Open admin menu"
            >
              <span className="material-symbols-outlined text-[22px]">menu</span>
            </button>
            <h1 className="font-serif text-lg sm:text-xl font-bold text-espresso-roast">
              Sunshine Brew Admin
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs text-espresso-roast/70 truncate max-w-[200px]">
              {user?.email}
            </span>
            <div className="w-9 h-9 rounded-full bg-[#5C1A1A] text-white text-xs font-bold flex items-center justify-center uppercase">
              {(user?.fullName?.[0] || user?.email?.[0] || 'A').toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
