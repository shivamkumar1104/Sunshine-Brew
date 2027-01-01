import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '@/services/adminService';
import { formatCurrency } from '@/utils/formatters';
import DataTable from '@/components/admin/DataTable';
import Badge from '@/components/common/Badge';
import Button from '@/components/common/Button';
import Loader from '@/components/common/Loader';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    adminService
      .getProducts()
      .then((res) => {
        if (active) setProducts(Array.isArray(res) ? res : res?.items || []);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const columns = [
    {
      key: 'name',
      label: 'Product',
      render: (row) => (
        <div className="flex items-center gap-3">
          <img
            src={row.image_url || '/images/matcha-latte.jpg'}
            alt={row.name}
            className="w-11 h-11 rounded-xl object-cover shrink-0 border border-oat-border"
          />
          <span className="font-semibold text-espresso-roast">{row.name}</span>
        </div>
      ),
    },
    { key: 'category', label: 'Category' },
    {
      key: 'price_inr',
      label: 'Price',
      render: (row) => (
        <span className="font-semibold text-[#5C1A1A]">
          {formatCurrency(row.price_inr ?? row.price ?? 0)}
        </span>
      ),
    },
    {
      key: 'in_stock',
      label: 'Status',
      render: (row) => (
        <Badge variant={row.in_stock === false ? 'danger' : 'success'}>
          {row.in_stock === false ? 'Out of Stock' : 'In Stock'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <Link
          to={`/admin/products/${row.id}/edit`}
          state={{ product: row }}
          className="text-xs font-semibold text-[#5C1A1A] hover:underline"
        >
          Edit
        </Link>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-terracotta-latte">
            Inventory
          </p>
          <h2 className="font-serif text-3xl font-bold text-[#5C1A1A]">Products</h2>
        </div>
        <Link to="/admin/products/new">
          <Button variant="primary" size="md">
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Product
          </Button>
        </Link>
      </div>

      {loading ? (
        <Loader message="Loading inventory..." />
      ) : (
        <DataTable columns={columns} data={products} emptyMessage="No products found." />
      )}
    </div>
  );
}
