import React, { useState } from 'react';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 2 * 1024 * 1024; // 2MB

export default function ImageUploader({ value, onChange, label = 'Product Image' }) {
  const [error, setError] = useState('');

  const handleFile = (file) => {
    setError('');
    if (!file) return;
    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('Please upload a JPEG, PNG, or WebP image.');
      return;
    }
    if (file.size > MAX_BYTES) {
      setError('Image must be 2MB or smaller.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      onChange?.({ file, previewUrl: String(reader.result) });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/80">
        {label}
      </label>

      <div className="flex flex-col sm:flex-row items-start gap-4">
        <div className="w-32 h-24 rounded-2xl border border-oat-border bg-oat-milk/50 overflow-hidden flex items-center justify-center shrink-0">
          {value ? (
            <img src={value} alt="Preview" className="w-full h-full object-cover" />
          ) : (
            <span className="material-symbols-outlined text-[32px] text-espresso-roast/30">
              image
            </span>
          )}
        </div>

        <label className="flex-1 w-full cursor-pointer rounded-2xl border-2 border-dashed border-oat-border hover:border-[#5C1A1A] bg-warm-cream/40 px-4 py-5 text-center transition-colors">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="hidden"
            onChange={(e) => handleFile(e.target.files?.[0])}
          />
          <span className="material-symbols-outlined text-[24px] text-[#5C1A1A] block mb-1">
            upload_file
          </span>
          <span className="text-xs font-semibold text-espresso-roast block">
            Click to upload JPEG, PNG, or WebP
          </span>
          <span className="text-[11px] text-espresso-roast/55 block mt-0.5">Max file size: 2MB</span>
        </label>
      </div>

      {error && <p className="text-xs font-medium text-red-700">{error}</p>}
    </div>
  );
}
