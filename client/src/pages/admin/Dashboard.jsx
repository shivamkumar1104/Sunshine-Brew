import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '@/services/adminService';
import { formatCurrency } from '@/utils/formatters';
import RevenueChart from '@/components/admin/RevenueChart';
import Loader from '@/components/common/Loader';
import Button from '@/components/common/Button';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminService
      .getDashboardStats()
      .then((res) => {
        if (active) setStats(res);
      })
      .catch(() => {
        if (active) setStats({ totalProducts: 0, totalOrders: 0, totalCustomers: 0, revenue: 0 });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) return <Loader message="Loading dashboard metrics..." />;

  const kpis = [
    { label: 'Total Revenue', value: formatCurrency(stats?.revenue || 0), icon: 'payments' },
    { label: 'Total Orders', value: stats?.totalOrders ?? 0, icon: 'receipt_long' },
    { label: 'Menu Items', value: stats?.totalProducts ?? 0, icon: 'inventory_2' },
    { label: 'Customers', value: stats?.totalCustomers ?? 0, icon: 'group' },
  ];

  const chartData = [
    { label: 'Mon', value: 1850 },
    { label: 'Tue', value: 2400 },
    { label: 'Wed', value: 1980 },
    { label: 'Thu', value: 3200 },
    { label: 'Fri', value: 4100 },
    { label: 'Sat', value: 5200 },
    { label: 'Sun', value: 4650 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
            Overview
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#5C1A1A]">Sales &amp; Operations</h2>
        </div>
        <Link to="/admin/products/new">
          <Button variant="primary" size="md">
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Product
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white rounded-3xl border border-oat-border p-5 shadow-sm flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-warm-cream flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[24px] text-[#5C1A1A]">
                {kpi.icon}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-espresso-roast/60 uppercase tracking-wider truncate">
                {kpi.label}
              </p>
              <p className="font-serif text-2xl font-bold text-espresso-roast mt-0.5 truncate">
                {kpi.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <RevenueChart data={chartData} title="Weekly Revenue Snapshot" />
    </div>
  );
}
