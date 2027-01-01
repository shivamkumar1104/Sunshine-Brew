import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { formatCurrency, formatDate } from '@/utils/formatters';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';

export default function OrderDetail() {
  const { id } = useParams();
  const { state } = useLocation();
  const order = state?.order;

  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
      <Link
        to="/account/orders"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/70 hover:text-[#5C1A1A]"
      >
        <span className="material-symbols-outlined text-[16px]">arrow_back</span>
        Back to Orders
      </Link>

      <div className="bg-white rounded-3xl border border-oat-border p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-oat-border pb-4">
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#5C1A1A]">
              Order #{id}
            </h1>
            <p className="text-xs text-espresso-roast/60 mt-1">
              {order?.created_at ? formatDate(order.created_at) : 'Order details'}
            </p>
          </div>
          <Badge variant="amber">{order?.status || 'Confirmed'}</Badge>
        </div>

        {order?.items?.length > 0 ? (
          <div className="divide-y divide-oat-border/60">
            {order.items.map((item, idx) => (
              <div key={item.id || idx} className="py-3 flex justify-between gap-3 text-sm">
                <span>
                  {item.quantity}× {item.name}
                </span>
                <span className="font-semibold">
                  {formatCurrency((item.price_inr ?? 0) * (item.quantity ?? 1))}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-espresso-roast/70">
            Detailed line items for this order will appear once loaded from the server.
          </p>
        )}

        {order && (
          <div className="pt-4 border-t border-oat-border flex justify-between font-bold text-base">
            <span>Total</span>
            <span className="text-[#5C1A1A]">
              {formatCurrency(order.total ?? order.total_inr ?? 0)}
            </span>
          </div>
        )}

        <Link to="/products" className="inline-block">
          <Button variant="primary" size="sm">Order Again</Button>
        </Link>
      </div>
    </section>
  );
}
