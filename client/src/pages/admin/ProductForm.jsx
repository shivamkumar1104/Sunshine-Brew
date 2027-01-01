import React, { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { adminService } from '@/services/adminService';
import { useCart } from '@/context/CartContext';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import ImageUploader from '@/components/admin/ImageUploader';

export default function ProductForm() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const { showToast } = useCart();

  const existing = state?.product || {};
  const isEdit = Boolean(id);

  const [name, setName] = useState(existing.name || '');
  const [price, setPrice] = useState(existing.price_inr ?? existing.price ?? '');
  const [category, setCategory] = useState(existing.category || 'Beverages');
  const [description, setDescription] = useState(existing.description || '');
  const [inStock, setInStock] = useState(existing.in_stock !== false);
  const [imageUrl, setImageUrl] = useState(existing.image_url || '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await adminService.createProduct({
        id: id || undefined,
        name: name.trim(),
        price_inr: Number(price),
        category: category.trim(),
        description: description.trim(),
        in_stock: inStock,
        image_url: imageUrl || '/images/matcha-latte.jpg',
      });
      showToast(isEdit ? 'Product updated!' : 'Product added!');
      navigate('/admin/products');
    } catch (err) {
      setError(err?.message || 'Could not save product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <Link
        to="/admin/products"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/70 hover:text-[#5C1A1A]"
      >
        <span className="material-symbols-outlined text-[16px]">arrow_back</span>
        Back to Products
      </Link>

      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Catalog Management
        </p>
        <h2 className="font-serif text-3xl font-bold text-[#5C1A1A]">
          {isEdit ? 'Edit Product' : 'Add New Product'}
        </h2>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl border border-oat-border p-6 sm:p-8 shadow-sm space-y-5"
      >
        <Input
          id="prod-name"
          label="Product Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Golden Hour Honey Latte"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="prod-price"
            label="Price (INR)"
            type="number"
            min="1"
            step="1"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="290"
          />
          <div className="space-y-1.5">
            <label
              htmlFor="prod-cat"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/80"
            >
              Category
            </label>
            <select
              id="prod-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-2xl border border-oat-border bg-white px-4 py-2.5 text-sm text-espresso-roast focus:outline-none focus:border-[#5C1A1A]"
            >
              <option>Beverages</option>
              <option>Starters</option>
              <option>Main Course</option>
              <option>Desserts</option>
              <option>Specials</option>
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="prod-desc"
            className="block text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/80"
          >
            Description
          </label>
          <textarea
            id="prod-desc"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short tasting notes or ingredients..."
            className="w-full rounded-2xl border border-oat-border bg-white px-4 py-3 text-sm text-espresso-roast focus:outline-none focus:border-[#5C1A1A]"
          />
        </div>

        <ImageUploader
          value={imageUrl}
          onChange={({ previewUrl }) => setImageUrl(previewUrl)}
        />

        <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="w-4 h-4 accent-[#5C1A1A]"
          />
          <span className="text-sm font-medium text-espresso-roast">Available / In Stock</span>
        </label>

        {error && (
          <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
            {error}
          </div>
        )}

        <div className="flex items-center gap-3 pt-2">
          <Button type="submit" loading={saving} size="lg">
            {isEdit ? 'Save Changes' : 'Create Product'}
          </Button>
          <Link to="/admin/products">
            <Button type="button" variant="outline" size="lg">
              Cancel
            </Button>
          </Link>
        </div>
      </form>
    </div>
  );
}
