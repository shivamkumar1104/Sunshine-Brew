import React, { useMemo, useState } from 'react';
import { useProducts } from '@/hooks/useProducts';
import { useDebounce } from '@/hooks/useDebounce';
import { useCart } from '@/context/CartContext';
import FilterBar from '@/components/product/FilterBar';
import ProductCard from '@/components/product/ProductCard';
import Loader from '@/components/common/Loader';

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedQuery = useDebounce(searchQuery, 200);

  const { products, loading, error } = useProducts();
  const { addItem, favoriteIds, toggleFavorite } = useCart();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [products]);

  const filtered = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    return products.filter((item) => {
      const catMatch = activeCategory === 'All' || item.category === activeCategory;
      const queryMatch =
        !q ||
        item.name?.toLowerCase().includes(q) ||
        item.description?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });
  }, [products, activeCategory, debouncedQuery]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta-latte">
          Small-Batch &amp; Seasonal
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#5C1A1A]">
          Our Seasonal Menu
        </h1>
        <p className="text-sm sm:text-base text-espresso-roast/75">
          Single-origin roasts, velvety oat lattes, and plant-forward kitchen plates crafted fresh
          every morning.
        </p>
      </div>

      <FilterBar
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {loading ? (
        <Loader message="Brewing our menu..." />
      ) : error ? (
        <div className="rounded-3xl bg-red-50 border border-red-200 p-8 text-center text-sm text-red-700">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="rounded-3xl bg-white border border-oat-border p-12 text-center space-y-2">
          <span className="material-symbols-outlined text-[40px] text-oat-border">search_off</span>
          <p className="font-serif text-xl font-bold text-espresso-roast">No matching items</p>
          <p className="text-sm text-espresso-roast/65">
            Try clearing your search or selecting a different category.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              isFavorite={favoriteIds.includes(item.id)}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addItem}
            />
          ))}
        </div>
      )}
    </section>
  );
}
