import React, { useEffect, useState } from 'react';
import { adminService } from '@/services/adminService';
import DataTable from '@/components/admin/DataTable';
import Badge from '@/components/common/Badge';
import Loader from '@/components/common/Loader';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminService
      .getCustomers()
      .then((res) => {
        if (active) setCustomers(Array.isArray(res) ? res : res?.customers || []);
      })
      .catch(() => {
        if (active) setCustomers([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const columns = [
    { key: 'full_name', label: 'Name', render: (row) => row.full_name || row.fullName || 'Guest' },
    { key: 'email', label: 'Email' },
    {
      key: 'role',
      label: 'Role',
      render: (row) => (
        <Badge variant={row.role === 'admin' ? 'amber' : 'neutral'}>{row.role || 'user'}</Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
          Team &amp; Guests
        </p>
        <h2 className="font-serif text-3xl font-bold text-[#5C1A1A]">Customers &amp; Roles</h2>
      </div>

      {loading ? (
        <Loader message="Loading customer directory..." />
      ) : (
        <DataTable columns={columns} data={customers} emptyMessage="No customers found yet." />
      )}
    </div>
  );
}
