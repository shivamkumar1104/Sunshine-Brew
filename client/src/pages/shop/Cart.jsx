import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/formatters';
import Button from '@/components/common/Button';

export default function Cart() {
  const { items, totals, updateQuantity, clearCart } = useCart();

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-oat-border pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
            Your Basket
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C1A1A]">
            Shopping Cart
          </h1>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={clearCart}
            className="text-xs font-semibold uppercase tracking-[0.1em] text-espresso-roast/65 hover:text-red-700"
          >
            Clear Cart
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="bg-white rounded-3xl border border-oat-border p-12 text-center space-y-4">
          <span className="material-symbols-outlined text-[48px] text-oat-border">
            shopping_basket
          </span>
          <h2 className="font-serif text-2xl font-bold text-espresso-roast">Your cart is empty</h2>
          <p className="text-sm text-espresso-roast/65 max-w-sm mx-auto">
            Add your favorite coffees, pastries, or seasonal plates from our menu to get started.
          </p>
          <Link to="/products">
            <Button variant="primary" size="lg">Browse Menu</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-3xl bg-white border border-oat-border shadow-sm"
              >
                <img
                  src={item.image_url || '/images/matcha-latte.jpg'}
                  alt={item.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <Link
                    to={`/products/${item.id}`}
                    className="font-serif text-base sm:text-lg font-bold text-espresso-roast hover:text-[#5C1A1A] truncate block"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-espresso-roast/60 mt-0.5">
                    {formatCurrency(item.price_inr)} each
                  </p>
                  <div className="inline-flex items-center gap-2 mt-3 rounded-full border border-oat-border bg-warm-cream/40 px-2 py-0.5">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-7 h-7 rounded-full hover:bg-oat-milk font-bold text-sm"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="text-xs font-bold w-6 text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-7 h-7 rounded-full hover:bg-oat-milk font-bold text-sm"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <p className="font-bold text-sm sm:text-base text-[#5C1A1A] whitespace-nowrap">
                  {formatCurrency(item.price_inr * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <aside className="bg-white rounded-3xl border border-oat-border p-6 shadow-sm space-y-4">
            <h2 className="font-serif text-xl font-bold text-espresso-roast">Order Summary</h2>
            <div className="space-y-2 text-sm text-espresso-roast/80">
              <div className="flex justify-between">
                <span>Subtotal ({totals.count} items)</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>{totals.delivery === 0 ? 'Free' : formatCurrency(totals.delivery)}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-espresso-roast pt-3 border-t border-oat-border">
                <span>Total</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>
            <p className="text-[11px] text-espresso-roast/55">
              Free delivery on orders of ₹1,000 or more.
            </p>
            <Link to="/checkout" className="block">
              <Button variant="primary" size="lg" className="w-full">
                Proceed to Checkout
              </Button>
            </Link>
          </aside>
        </div>
      )}
    </section>
  );
}
