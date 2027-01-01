import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderService } from '@/services/orderService';
import { formatCurrency, formatDate } from '@/utils/formatters';
import Loader from '@/components/common/Loader';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    orderService
      .getOrders()
      .then((res) => {
        if (active) setOrders(Array.isArray(res) ? res : res?.orders || []);
      })
      .catch(() => {
        if (active) setOrders([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="border-b border-oat-border pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
            Account
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C1A1A]">My Orders</h1>
        </div>
        <Link to="/products">
          <Button variant="outline" size="sm">Order Again</Button>
        </Link>
      </div>

      {loading ? (
        <Loader message="Loading your orders..." />
      ) : orders.length === 0 ? (
        <div className="bg-white rounded-3xl border border-oat-border p-12 text-center space-y-3">
          <span className="material-symbols-outlined text-[44px] text-oat-border">receipt_long</span>
          <h2 className="font-serif text-2xl font-bold text-espresso-roast">No orders yet</h2>
          <p className="text-sm text-espresso-roast/65 max-w-sm mx-auto">
            Once you place an order, it will appear right here with live status details.
          </p>
          <Link to="/products">
            <Button variant="primary" size="md">Explore Menu</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-3xl border border-oat-border p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <p className="font-serif text-lg font-bold text-espresso-roast">
                    Order #{order.id}
                  </p>
                  <Badge variant="amber">{order.status || 'Confirmed'}</Badge>
                </div>
                <p className="text-xs text-espresso-roast/60">
                  {order.created_at ? formatDate(order.created_at) : 'Recent order'}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <p className="font-bold text-base text-[#5C1A1A]">
                  {formatCurrency(order.total ?? order.total_inr ?? 0)}
                </p>
                <Link to={`/account/orders/${order.id}`} state={{ order }}>
                  <Button variant="outline" size="sm">Details</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
