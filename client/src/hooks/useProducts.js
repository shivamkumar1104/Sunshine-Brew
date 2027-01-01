import { useCallback, useEffect, useState } from 'react';
import { productService } from '@/services/productService';

export function useProducts(filters = {}) {
  const { category = 'All', dietary = 'all', search = '' } = filters;
  const [products, setProducts] = useState(() =>
    productService.getLocal({ category, dietary, search })
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const refetch = useCallback(async () => {
    setError('');
    try {
      const items = await productService.getAll({ category, dietary, search });
      if (Array.isArray(items) && items.length > 0) {
        setProducts(items);
      }
    } catch (err) {
      setError(err?.message || 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, [category, dietary, search]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { products, loading, error, refetch };
}
