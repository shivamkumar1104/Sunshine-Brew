import React, { useState } from 'react';
import Input from '@/components/common/Input';
import Button from '@/components/common/Button';
import DataTable from '@/components/admin/DataTable';
import Badge from '@/components/common/Badge';

export default function AdminCoupons() {
  const [coupons, setCoupons] = useState([
    { id: '1', code: 'SUNSHINE10', discount: '10% off', status: 'Active' },
  ]);
  const [code, setCode] = useState('');
  const [discount, setDiscount] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!code.trim() || !discount.trim()) return;
    setCoupons((prev) => [
      { id: Date.now().toString(), code: code.trim().toUpperCase(), discount: discount.trim(), status: 'Active' },
      ...prev,
    ]);
    setCode('');
    setDiscount('');
  };

  const columns = [
    { key: 'code', label: 'Promo Code', render: (r) => <span className="font-bold">{r.code}</span> },
    { key: 'discount', label: 'Discount' },
    { key: 'status', label: 'Status', render: (r) => <Badge variant="success">{r.status}</Badge> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Promotions
        </p>
        <h2 className="font-serif text-3xl font-bold text-[#5C1A1A]">Coupons</h2>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-white rounded-3xl border border-oat-border p-5 sm:p-6 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 items-end"
      >
        <Input
          id="coupon-code"
          label="Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="BREW20"
        />
        <Input
          id="coupon-discount"
          label="Discount"
          value={discount}
          onChange={(e) => setDiscount(e.target.value)}
          placeholder="20% off"
        />
        <Button type="submit" variant="primary" size="md">
          Create Coupon
        </Button>
      </form>

      <DataTable columns={columns} data={coupons} emptyMessage="No coupons yet." />
    </div>
  );
}
