import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Sidebar({ title, items = [], open = false, onClose, footer }) {
  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-oat-border w-64">
      <div className="px-5 py-5 border-b border-oat-border flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
            Sunshine Brew
          </p>
          <h2 className="font-serif text-lg font-bold text-espresso-roast mt-0.5">{title}</h2>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-espresso-roast/70 hover:bg-oat-milk"
            aria-label="Close sidebar"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-1">
        {items.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#5C1A1A] text-white shadow-sm'
                  : 'text-espresso-roast/80 hover:bg-warm-cream hover:text-[#5C1A1A]'
              }`
            }
          >
            {item.icon && <span className="material-symbols-outlined text-[20px]">{item.icon}</span>}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {footer && <div className="p-4 border-t border-oat-border">{footer}</div>}
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0">{navContent}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-espresso-roast/45 backdrop-blur-sm" onClick={onClose} />
          <div className="relative z-10 h-full shadow-2xl">{navContent}</div>
        </div>
      )}
    </>
  );
}
