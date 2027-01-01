import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { formatCurrency } from '@/utils/formatters';
import Button from '@/components/common/Button';

export default function CartDrawer({ open, onClose }) {
  const { items, totals, updateQuantity } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end">
      <div className="fixed inset-0 bg-espresso-roast/45 backdrop-blur-sm" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col">
        <div className="px-5 py-4 border-b border-oat-border flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-espresso-roast">Your Order</h2>
            <p className="text-xs text-espresso-roast/60">
              {totals.count} {totals.count === 1 ? 'item' : 'items'} in cart
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-oat-milk text-espresso-roast transition-colors"
            aria-label="Close cart drawer"
          >
            <span className="material-symbols-outlined text-[22px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-16 gap-3">
              <span className="material-symbols-outlined text-[48px] text-oat-border">
                shopping_basket
              </span>
              <p className="font-serif text-lg text-espresso-roast">Your cart is empty</p>
              <p className="text-sm text-espresso-roast/60 max-w-xs">
                Explore our seasonal brews and artisan plates to start an order.
              </p>
              <Link to="/products" onClick={onClose}>
                <Button variant="primary" size="sm">Browse Menu</Button>
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 p-3 rounded-2xl border border-oat-border/80 bg-warm-cream/40"
              >
                <img
                  src={item.image_url || '/images/matcha-latte.jpg'}
                  alt={item.name}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-serif text-sm font-bold text-espresso-roast truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-espresso-roast/65">{formatCurrency(item.price_inr)}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, -1)}
                      className="w-6 h-6 rounded-full border border-oat-border bg-white text-espresso-roast text-xs font-bold hover:bg-oat-milk"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="text-xs font-semibold w-5 text-center">{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.id, 1)}
                      className="w-6 h-6 rounded-full border border-oat-border bg-white text-espresso-roast text-xs font-bold hover:bg-oat-milk"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                </div>
                <p className="text-sm font-bold text-[#5C1A1A] whitespace-nowrap">
                  {formatCurrency(item.price_inr * item.quantity)}
                </p>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-oat-border bg-warm-cream/30 flex flex-col gap-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-espresso-roast/80">
                <span>Subtotal</span>
                <span>{formatCurrency(totals.subtotal)}</span>
              </div>
              <div className="flex justify-between text-espresso-roast/80">
                <span>Delivery</span>
                <span>{totals.delivery === 0 ? 'Free' : formatCurrency(totals.delivery)}</span>
              </div>
              <div className="flex justify-between font-bold text-base text-espresso-roast pt-2 border-t border-oat-border">
                <span>Total</span>
                <span>{formatCurrency(totals.total)}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <Link to="/cart" onClick={onClose} className="w-full">
                <Button variant="outline" className="w-full" size="sm">View Cart</Button>
              </Link>
              <Link to="/checkout" onClick={onClose} className="w-full">
                <Button variant="primary" className="w-full" size="sm">Checkout</Button>
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
