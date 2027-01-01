import React, { useState } from 'react';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';

const STORAGE_KEY = 'sunshine_brew_addresses_v1';

function loadAddresses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function Addresses() {
  const [addresses, setAddresses] = useState(loadAddresses);
  const [label, setLabel] = useState('Home');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('Hyderabad, Telangana');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!street.trim()) return;
    const next = [
      { id: Date.now().toString(), label: label.trim() || 'Home', street: street.trim(), city: city.trim() },
      ...addresses,
    ];
    setAddresses(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setStreet('');
  };

  const handleRemove = (id) => {
    const next = addresses.filter((a) => a.id !== id);
    setAddresses(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="border-b border-oat-border pb-4">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Account
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C1A1A]">
          Saved Addresses
        </h1>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-white rounded-3xl border border-oat-border p-6 shadow-sm space-y-4"
      >
        <h2 className="font-serif text-xl font-bold text-espresso-roast">Add New Address</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="addr-label"
            label="Label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Home, Office..."
          />
          <Input
            id="addr-city"
            label="City & State"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </div>
        <Input
          id="addr-street"
          label="Street Address"
          required
          value={street}
          onChange={(e) => setStreet(e.target.value)}
          placeholder="42 Sunlit Courtyard, Jubilee Hills"
        />
        <Button type="submit" variant="primary" size="md">
          Save Address
        </Button>
      </form>

      {addresses.length === 0 ? (
        <p className="text-sm text-espresso-roast/65 text-center py-6">
          No saved addresses yet. Add one above for faster checkout.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <div
              key={addr.id}
              className="bg-white rounded-3xl border border-oat-border p-5 shadow-sm flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <Badge variant="amber">{addr.label}</Badge>
                <p className="text-sm font-medium text-espresso-roast">{addr.street}</p>
                <p className="text-xs text-espresso-roast/65">{addr.city}</p>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(addr.id)}
                className="self-start text-xs font-semibold text-red-700 hover:underline"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
