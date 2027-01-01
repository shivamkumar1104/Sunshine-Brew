import React from 'react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '@/utils/formatters';
import Badge from '@/components/common/Badge';

export default function ProductCard({ item, isFavorite = false, onToggleFavorite, onAddToCart }) {
  const inStock = item.in_stock !== false;
  const price = Number(item.price_inr ?? item.price ?? 0);

  return (
    <article className="h-full flex flex-col bg-white rounded-3xl border border-oat-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-oat-milk/60 shrink-0">
        <Link to={`/products/${item.id}`} className="block w-full h-full">
          <img
            src={item.image_url || '/images/matcha-latte.jpg'}
            alt={item.name}
            className="w-full h-full object-cover contrast-[1.03] saturate-[0.92] sepia-[0.06] hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
        </Link>

        {!inStock && (
          <div className="absolute top-3 left-3">
            <Badge variant="danger">Out of Stock</Badge>
          </div>
        )}

        {onToggleFavorite && (
          <button
            type="button"
            onClick={() => onToggleFavorite(item.id)}
            aria-label={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 border border-oat-border shadow-sm flex items-center justify-center text-espresso-roast hover:text-[#5C1A1A] transition-colors"
          >
            <span
              className={`material-symbols-outlined text-[19px] ${
                isFavorite ? 'text-[#5C1A1A] icon-fill' : ''
              }`}
            >
              favorite
            </span>
          </button>
        )}
      </div>

      <div className="flex-1 flex flex-col p-4 sm:p-5 gap-2">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/products/${item.id}`} className="min-w-0">
            <h3 className="font-serif text-lg font-bold text-espresso-roast leading-snug hover:text-[#5C1A1A] transition-colors line-clamp-2">
              {item.name}
            </h3>
          </Link>
          <span className="shrink-0 whitespace-nowrap font-sans text-sm sm:text-base font-bold text-[#5C1A1A]">
            {formatCurrency(price)}
          </span>
        </div>

        {item.category && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta-latte">
            {item.category}
          </p>
        )}

        <p className="text-sm text-espresso-roast/70 leading-relaxed line-clamp-2">
          {item.description || 'Crafted fresh each morning with small-batch ingredients.'}
        </p>

        <div className="mt-auto pt-3 flex items-center justify-between gap-3 border-t border-oat-border/60">
          <Link
            to={`/products/${item.id}`}
            className="text-xs font-semibold uppercase tracking-[0.1em] text-espresso-roast/70 hover:text-[#5C1A1A] transition-colors"
          >
            View Details
          </Link>
          <button
            type="button"
            disabled={!inStock}
            onClick={() => onAddToCart && onAddToCart({ ...item, price_inr: price })}
            aria-label={`Add ${item.name} to cart`}
            title={inStock ? 'Add to cart' : 'Out of stock'}
            className="inline-flex items-center justify-center gap-1.5 bg-[#5C1A1A] text-white px-3.5 py-2 rounded-full text-xs font-semibold hover:bg-espresso-roast transition-colors disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
