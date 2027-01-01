const RAW_API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/+$/, '');
const API_BASE = RAW_API_URL.endsWith('/api') ? RAW_API_URL.slice(0, -4) : RAW_API_URL;

export async function handleRazorpayPayment(totalAmountInINR, user = {}, { onSuccess, onError } = {}) {
  try {
    if (!window.Razorpay) {
      throw new Error('Razorpay checkout script failed to load. Please refresh and try again.');
    }

    const key = import.meta.env.VITE_RAZORPAY_KEY_ID;
    if (!key) {
      throw new Error('Missing VITE_RAZORPAY_KEY_ID in client/.env.');
    }

    // 1. Create order on backend
    const orderRes = await fetch(`${API_BASE}/api/payment/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: totalAmountInINR }),
    });
    const order = await orderRes.json();

    if (!orderRes.ok || !order.id) {
      throw new Error(order.error || 'Could not initiate payment. Please try again.');
    }

    // 2. Open Razorpay Checkout modal
    return await new Promise((resolve, reject) => {
      const options = {
        key,
        amount: order.amount,
        currency: order.currency,
        name: 'Sunshine Brew Coffee House',
        description: 'Café Order Payment',
        order_id: order.id,
        prefill: {
          name: user.name || '',
          email: user.email || '',
          contact: user.phone || '',
        },
        theme: {
          color: '#5C1A1A',
        },
        modal: {
          ondismiss: () => resolve({ dismissed: true }),
        },
        handler: async function (response) {
          try {
            // 3. Verify payment on backend
            const verifyRes = await fetch(`${API_BASE}/api/payment/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(response),
            });
            const result = await verifyRes.json();

            if (verifyRes.ok && result.verified) {
              await onSuccess?.(result);
              resolve(result);
            } else {
              const err = new Error(result.error || 'Payment verification failed.');
              onError?.(err);
              reject(err);
            }
          } catch (err) {
            onError?.(err);
            reject(err);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        const err = new Error(resp?.error?.description || 'Payment failed.');
        onError?.(err);
        reject(err);
      });
      rzp.open();
    });
  } catch (err) {
    onError?.(err);
    throw err;
  }
}
