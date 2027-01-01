import React from 'react';
import { formatCurrency } from '@/utils/formatters';

export default function RevenueChart({ data = [], title = 'Revenue Overview' }) {
  const maxVal = Math.max(...data.map((d) => Number(d.value) || 0), 1);

  return (
    <div className="bg-white rounded-3xl border border-oat-border p-5 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-serif text-lg font-bold text-espresso-roast">{title}</h3>
        <span className="text-xs font-semibold text-espresso-roast/60">Last {data.length} periods</span>
      </div>

      {data.length === 0 ? (
        <p className="text-sm text-espresso-roast/60 py-10 text-center">No revenue data yet.</p>
      ) : (
        <div className="flex items-end justify-between gap-2 sm:gap-4 h-48 pt-4">
          {data.map((item) => {
            const pct = Math.max(6, Math.round(((Number(item.value) || 0) / maxVal) * 100));
            return (
              <div key={item.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[10px] font-semibold text-espresso-roast/70 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {formatCurrency(item.value)}
                </span>
                <div
                  className="w-full max-w-[44px] rounded-t-xl bg-gradient-to-t from-[#5C1A1A] to-golden-amber transition-all duration-300 group-hover:opacity-90"
                  style={{ height: `${pct}%` }}
                  title={`${item.label}: ${formatCurrency(item.value)}`}
                />
                <span className="text-[11px] font-medium text-espresso-roast/65 whitespace-nowrap">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
