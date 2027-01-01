import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { orderService } from '@/services/orderService';
import { formatCurrency } from '@/utils/formatters';
import { handleRazorpayPayment } from '@/utils/razorpay';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function Checkout() {
  const { items, totals, clearCart, showToast } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.fullName || '');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState(user?.email || '');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (items.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-3xl font-bold text-[#5C1A1A]">Nothing to Checkout</h1>
        <p className="text-sm text-espresso-roast/70">
          Add items to your cart before proceeding to checkout.
        </p>
        <Link to="/products">
          <Button variant="primary" size="lg">Browse Menu</Button>
        </Link>
      </section>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const payload = {
      customer_name: name.trim(),
      customer_phone: phone.trim(),
      customer_email: email.trim(),
      delivery_address: address.trim(),
      payment_method: paymentMethod,
      notes: notes.trim(),
      items: items.map((i) => ({
        id: i.id,
        name: i.name,
        quantity: i.quantity,
        price_inr: i.price_inr,
      })),
      subtotal: totals.subtotal,
      delivery: totals.delivery,
      total: totals.total,
    };

    try {
      if (paymentMethod === 'razorpay') {
        const result = await handleRazorpayPayment(totals.total, {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
        });
        if (result?.dismissed) {
          setSubmitting(false);
          return;
        }
        payload.payment_method = `razorpay:${result.paymentId}`;
      }
      const res = await orderService.createOrder(payload);
      clearCart();
      showToast('Order placed successfully!');
      navigate('/order-success', {
        state: { order: res?.order || { ...payload, id: `SB-${Date.now().toString().slice(-6)}` } },
      });
    } catch (err) {
      if (paymentMethod === 'razorpay') {
        setError(err?.message || 'Payment failed or could not be verified.');
        setSubmitting(false);
        return;
      }
      const localOrder = { ...payload, id: `SB-${Date.now().toString().slice(-6)}` };
      clearCart();
      showToast('Order received!');
      navigate('/order-success', { state: { order: localOrder } });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Almost There
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#5C1A1A]">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-oat-border p-6 sm:p-8 shadow-sm space-y-5">
          <h2 className="font-serif text-xl font-bold text-espresso-roast">Delivery Details</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              id="checkout-name"
              label="Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
            <Input
              id="checkout-phone"
              label="Phone Number"
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
            />
          </div>

          <Input
            id="checkout-email"
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />

          <Input
            id="checkout-address"
            label="Delivery Address (Hyderabad)"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Flat/House No, Street, Jubilee Hills, Hyderabad"
          />

          <div className="space-y-2">
            <label className="block text-xs font-semibold uppercase tracking-[0.12em] text-espresso-roast/80">
              Payment Method
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: 'razorpay', label: 'Pay with Razorpay' },
                { id: 'cod', label: 'Cash on Delivery' },
                { id: 'upi', label: 'UPI / Pay at Pickup' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPaymentMethod(opt.id)}
                  className={`px-4 py-3 rounded-2xl border text-sm font-semibold transition-colors ${
                    paymentMethod === opt.id
                      ? 'bg-[#5C1A1A] text-white border-[#5C1A1A]'
                      : 'bg-warm-cream/40 text-espresso-roast border-oat-border hover:border-[#5C1A1A]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <Input
            id="checkout-notes"
            label="Order Notes (Optional)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Less sugar, oat milk, extra hot..."
          />

          {error && (
            <div className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700">
              {error}
            </div>
          )}
        </div>

        <aside className="bg-white rounded-3xl border border-oat-border p-6 shadow-sm space-y-4">
          <h2 className="font-serif text-xl font-bold text-espresso-roast">Order Summary</h2>
          <div className="divide-y divide-oat-border/60 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.id} className="py-2.5 flex justify-between gap-2 text-sm">
                <span className="text-espresso-roast/85 truncate">
                  {item.quantity}× {item.name}
                </span>
                <span className="font-semibold shrink-0">
                  {formatCurrency(item.price_inr * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5 text-sm pt-3 border-t border-oat-border">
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
          <Button type="submit" loading={submitting} size="lg" className="w-full">
            {paymentMethod === 'razorpay' ? 'Pay with Razorpay' : 'Place Order'}
          </Button>
        </aside>
      </form>
    </section>
  );
}
