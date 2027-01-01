import React from 'react';

const VARIANTS = {
  primary: 'bg-[#5C1A1A] text-white hover:bg-espresso-roast shadow-sm',
  amber: 'bg-golden-amber text-espresso-roast hover:bg-terracotta-latte hover:text-warm-cream shadow-sm',
  outline: 'border border-espresso-roast text-espresso-roast hover:bg-espresso-roast hover:text-warm-cream',
  ghost: 'text-espresso-roast hover:bg-oat-milk',
  danger: 'bg-error text-white hover:opacity-90',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-2.5 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  disabled = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap ${VARIANTS[variant] || VARIANTS.primary} ${SIZES[size] || SIZES.md} ${className}`}
      {...props}
    >
      {loading && (
        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      )}
      {children}
    </button>
  );
}
