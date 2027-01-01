import React from 'react';

export default function Input({ label, error, icon, className = '', id, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="block text-xs font-semibold uppercase tracking-wider text-espresso-roast/80 mb-1.5"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-espresso-roast/60 pointer-events-none text-[20px]">
            {icon}
          </span>
        )}
        <input
          id={id}
          className={`form-input-soft ${icon ? 'pl-11' : ''} ${error ? 'border-error focus:border-error focus:ring-error/30' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <p className="text-xs text-error mt-1">{error}</p>}
    </div>
  );
}
