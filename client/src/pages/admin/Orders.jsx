import React, { useEffect, useState } from 'react';
import { adminService } from '@/services/adminService';
import { formatCurrency, formatDate } from '@/utils/formatters';
import DataTable from '@/components/admin/DataTable';
import Badge from '@/components/common/Badge';
import Loader from '@/components/common/Loader';

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminService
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

  const columns = [
    { key: 'id', label: 'Order ID', render: (row) => <span className="font-semibold">#{row.id}</span> },
    { key: 'customer_name', label: 'Customer', render: (row) => row.customer_name || 'Guest' },
    {
      key: 'total',
      label: 'Total',
      render: (row) => (
        <span className="font-semibold text-[#5C1A1A]">
          {formatCurrency(row.total ?? row.total_inr ?? 0)}
        </span>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <Badge variant="amber">{row.status || 'Confirmed'}</Badge>,
    },
    {
      key: 'created_at',
      label: 'Date',
      render: (row) => (row.created_at ? formatDate(row.created_at) : '—'),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Fulfillment
        </p>
        <h2 className="font-serif text-3xl font-bold text-[#5C1A1A]">Orders</h2>
      </div>

      {loading ? (
        <Loader message="Loading orders..." />
      ) : (
        <DataTable columns={columns} data={orders} emptyMessage="No orders placed yet." />
      )}
    </div>
  );
}
