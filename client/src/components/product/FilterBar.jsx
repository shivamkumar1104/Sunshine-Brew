import React from 'react';

export default function FilterBar({
  categories = [],
  activeCategory,
  onCategoryChange,
  searchQuery,
  onSearchChange,
  placeholder = 'Search coffee, toast, desserts...',
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-oat-border">
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors shrink-0 ${
                active
                  ? 'bg-[#5C1A1A] text-white shadow-sm'
                  : 'bg-white border border-oat-border text-espresso-roast/80 hover:border-[#5C1A1A] hover:text-[#5C1A1A]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="relative w-full md:w-72 shrink-0">
        <span className="material-symbols-outlined text-[18px] text-espresso-roast/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
          search
        </span>
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder={placeholder}
          aria-label="Search menu items"
          className="w-full rounded-full border border-oat-border bg-white pl-10 pr-4 py-2 text-sm text-espresso-roast placeholder:text-espresso-roast/45 focus:outline-none focus:border-[#5C1A1A] focus:ring-2 focus:ring-[#5C1A1A]/15"
        />
      </div>
    </div>
  );
}
