import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RAW_API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/+$/, '');
const API_BASE = RAW_API_URL.endsWith('/api') ? RAW_API_URL.slice(0, -4) : RAW_API_URL;

export default function AdminAddItem() {
  const [form, setForm] = useState({
    name: '',
    category: 'Beverages',
    price: '',
    description: '',
    image: '',
  });
  const [status, setStatus] = useState('');
  const [isError, setIsError] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setIsError(false);
    setStatus('Saving...');

    try {
      const res = await fetch(`${API_BASE}/api/menu`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          category: form.category,
          price: Number(form.price),
          price_inr: Number(form.price),
          description: form.description.trim(),
          image: form.image.trim(),
          image_url: form.image.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Failed to add item');
      }

      setStatus('Item added successfully!');
      setForm({ name: '', category: 'Beverages', price: '', description: '', image: '' });
    } catch (err) {
      setIsError(true);
      setStatus(err.message || 'Error adding item. Check backend logs.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF6F0] flex items-center justify-center p-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white border border-[#5C1A1A]/15 rounded-2xl p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-serif text-[#5C1A1A]">Add Menu Item (Admin)</h1>
          <Link
            to="/menu"
            className="text-xs font-semibold uppercase tracking-wider text-[#5C1A1A]/75 hover:text-[#5C1A1A] hover:underline whitespace-nowrap"
          >
            View Menu
          </Link>
        </div>

        <input
          type="text"
          placeholder="Item Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border border-[#5C1A1A]/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#5C1A1A]"
        />

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full border border-[#5C1A1A]/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#5C1A1A] bg-white"
        >
          <option>Beverages</option>
          <option>Starters</option>
          <option>Main Course</option>
          <option>Desserts</option>
          <option>Specials</option>
        </select>

        <input
          type="number"
          placeholder="Price (INR)"
          min="1"
          required
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="w-full border border-[#5C1A1A]/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#5C1A1A]"
        />

        <textarea
          placeholder="Short description"
          rows={3}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full border border-[#5C1A1A]/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#5C1A1A]"
        />

        <input
          type="text"
          placeholder="Image path (e.g. /images/menu/beverages/11-latte.webp)"
          value={form.image}
          onChange={(e) => setForm({ ...form, image: e.target.value })}
          className="w-full border border-[#5C1A1A]/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#5C1A1A]"
        />

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-[#5C1A1A] text-white py-2.5 rounded-full font-medium hover:opacity-90 disabled:opacity-60 transition-opacity"
        >
          {saving ? 'Saving...' : 'Add Item'}
        </button>

        {status && (
          <p
            className={`text-sm text-center font-medium ${
              isError ? 'text-red-700' : 'text-[#5C1A1A]'
            }`}
          >
            {status}
          </p>
        )}
      </form>
    </div>
  );
}
