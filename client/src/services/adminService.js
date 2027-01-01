import api from './api';
import { productService } from './productService';
import { orderService } from './orderService';

export const adminService = {
  async getDashboardStats() {
    const [products, orders, reservations] = await Promise.all([
      productService.getAll(),
      orderService.getOrders(),
      orderService.getReservations(),
    ]);
    const revenue = orders.reduce((sum, o) => sum + (Number(o.total_inr) || 0), 0);
    return {
      totalRevenue: revenue,
      totalOrders: orders.length,
      totalProducts: products.length,
      totalReservations: reservations.length,
      recentOrders: orders.slice(0, 6),
    };
  },

  async getProducts() {
    return productService.getAll();
  },

  async createProduct(payload) {
    return api.post('/menu', payload);
  },

  async getOrders() {
    return orderService.getOrders();
  },

  async getCustomers() {
    try {
      const raw = localStorage.getItem('sunshine_brew_users_v1');
      const users = raw ? JSON.parse(raw) : [];
      return Array.isArray(users)
        ? users.map(({ password: _p, ...rest }) => rest)
        : [];
    } catch {
      return [];
    }
  },
};
