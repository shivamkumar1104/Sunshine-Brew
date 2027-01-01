import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { formatCurrency } from '@/utils/formatters';
import Button from '@/components/common/Button';

export default function OrderSuccess() {
  const { state } = useLocation();
  const order = state?.order;

  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
      <div className="bg-white rounded-3xl border border-oat-border shadow-sm p-8 sm:p-10 space-y-5">
        <div className="w-16 h-16 mx-auto rounded-full bg-natural-green/20 flex items-center justify-center">
          <span className="material-symbols-outlined text-[36px] text-natural-green icon-fill">
            check_circle
          </span>
        </div>

        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-terracotta-latte">
          Order Confirmed
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C1A1A]">
          Thank You for Your Order!
        </h1>
        <p className="text-sm text-espresso-roast/75 max-w-md mx-auto">
          We are warming up the espresso machine. Your freshly prepared order will be ready shortly.
        </p>

        {order && (
          <div className="rounded-2xl bg-warm-cream/60 border border-oat-border p-4 text-left text-sm space-y-1.5">
            <p>
              <span className="text-espresso-roast/60">Order ID:</span>{' '}
              <strong className="text-espresso-roast">{order.id}</strong>
            </p>
            {order.customer_name && (
              <p>
                <span className="text-espresso-roast/60">Name:</span> {order.customer_name}
              </p>
            )}
            {order.total != null && (
              <p>
                <span className="text-espresso-roast/60">Total:</span>{' '}
                <strong className="text-[#5C1A1A]">{formatCurrency(order.total)}</strong>
              </p>
            )}
          </div>
        )}

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link to="/account/orders">
            <Button variant="primary" size="md">View My Orders</Button>
          </Link>
          <Link to="/products">
            <Button variant="outline" size="md">Order More</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
