import React from 'react';

const TONES = {
  neutral: 'bg-oat-milk text-espresso-roast/85 border-oat-border',
  maroon: 'bg-[#5C1A1A]/10 text-[#5C1A1A] border-[#5C1A1A]/20',
  amber: 'bg-golden-amber/20 text-espresso-roast border-golden-amber/40',
  green: 'bg-natural-green/15 text-natural-green border-natural-green/30',
  danger: 'bg-error/10 text-error border-error/25',
};

export default function Badge({ children, tone = 'neutral', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border whitespace-nowrap ${TONES[tone] || TONES.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
