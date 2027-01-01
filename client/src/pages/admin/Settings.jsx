import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';

export default function AdminSettings() {
  const { showToast } = useCart();
  const [storeName, setStoreName] = useState('Sunshine Brew Coffee House');
  const [city, setCity] = useState('Hyderabad, Telangana 500033');
  const [deliveryFee, setDeliveryFee] = useState('40');
  const [freeDeliveryMin, setFreeDeliveryMin] = useState('1000');
  const [supportEmail, setSupportEmail] = useState('support@sunshinebrew.co.in');

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Store settings saved');
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Configuration
        </p>
        <h2 className="font-serif text-3xl font-bold text-[#5C1A1A]">Store Settings</h2>
      </div>

      <form
        onSubmit={handleSave}
        className="bg-white rounded-3xl border border-oat-border p-6 sm:p-8 shadow-sm space-y-5"
      >
        <Input
          id="set-name"
          label="Store Name"
          value={storeName}
          onChange={(e) => setStoreName(e.target.value)}
        />
        <Input
          id="set-city"
          label="Location"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <Input
          id="set-email"
          label="Support Email"
          type="email"
          value={supportEmail}
          onChange={(e) => setSupportEmail(e.target.value)}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            id="set-fee"
            label="Delivery Fee (INR)"
            type="number"
            value={deliveryFee}
            onChange={(e) => setDeliveryFee(e.target.value)}
          />
          <Input
            id="set-min"
            label="Free Delivery Threshold (INR)"
            type="number"
            value={freeDeliveryMin}
            onChange={(e) => setFreeDeliveryMin(e.target.value)}
          />
        </div>
        <Button type="submit" variant="primary" size="lg">
          Save Settings
        </Button>
      </form>
    </div>
  );
}
