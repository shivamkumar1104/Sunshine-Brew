import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { productService } from '@/services/productService';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/formatters';
import Loader from '@/components/common/Loader';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import ReviewSection from '@/components/product/ReviewSection';

export default function ProductDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const { addItem, favoriteIds, toggleFavorite } = useCart();

  useEffect(() => {
    let active = true;
    setLoading(true);
    productService
      .getById(id)
      .then((res) => {
        if (active) setItem(res || null);
      })
      .catch(() => {
        if (active) setItem(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <Loader fullScreen message="Loading item..." />;

  if (!item) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-bold text-[#5C1A1A]">Item Not Found</h1>
        <p className="text-sm text-espresso-roast/70">
          This menu item may have been removed or is currently unavailable.
        </p>
        <Link to="/products">
          <Button variant="primary">Back to Menu</Button>
        </Link>
      </section>
    );
  }

  const price = Number(item.price_inr ?? item.price ?? 0);
  const inStock = item.in_stock !== false;
  const isFav = favoriteIds.includes(item.id);

  const handleAdd = () => {
    for (let i = 0; i < qty; i += 1) {
      addItem({ ...item, price_inr: price });
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-12">
      <Link
        to="/products"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/70 hover:text-[#5C1A1A]"
      >
        <span className="material-symbols-outlined text-[16px]">arrow_back</span>
        Back to Menu
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        <div className="aspect-[4/3] w-full rounded-3xl overflow-hidden border border-oat-border bg-oat-milk/50 shadow-sm">
          <img
            src={item.image_url || '/images/matcha-latte.jpg'}
            alt={item.name}
            className="w-full h-full object-cover contrast-[1.03] saturate-[0.92] sepia-[0.06]"
          />
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {item.category && <Badge variant="amber">{item.category}</Badge>}
            <Badge variant={inStock ? 'success' : 'danger'}>
              {inStock ? 'Available' : 'Out of Stock'}
            </Badge>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C1A1A]">{item.name}</h1>
          <p className="text-2xl font-bold text-espresso-roast">{formatCurrency(price)}</p>
          <p className="text-sm sm:text-base text-espresso-roast/80 leading-relaxed">
            {item.description || 'Crafted fresh each morning with small-batch ingredients.'}
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center rounded-full border border-oat-border bg-white px-2 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-8 h-8 rounded-full hover:bg-oat-milk font-bold text-espresso-roast"
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="w-8 text-center text-sm font-semibold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-8 h-8 rounded-full hover:bg-oat-milk font-bold text-espresso-roast"
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              disabled={!inStock}
              onClick={handleAdd}
              className="flex-1 sm:flex-none"
            >
              <span className="material-symbols-outlined text-[18px]">shopping_cart</span>
              Add to Cart · {formatCurrency(price * qty)}
            </Button>

            <button
              type="button"
              onClick={() => toggleFavorite(item.id)}
              aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
              className="w-12 h-12 rounded-full border border-oat-border bg-white flex items-center justify-center text-espresso-roast hover:text-[#5C1A1A]"
            >
              <span
                className={`material-symbols-outlined text-[22px] ${
                  isFav ? 'text-[#5C1A1A] icon-fill' : ''
                }`}
              >
                favorite
              </span>
            </button>
          </div>
        </div>
      </div>

      <ReviewSection productId={item.id} heading={`Reviews for ${item.name}`} />
    </section>
  );
}
