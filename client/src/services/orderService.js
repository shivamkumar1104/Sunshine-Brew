import api from './api';

export const orderService = {
  async getOrders() {
    try {
      const res = await api.get('/orders');
      return Array.isArray(res?.orders) ? res.orders : [];
    } catch {
      return [];
    }
  },

  async createOrder(payload) {
    return api.post('/orders', payload);
  },

  async getReservationAvailability(date) {
    return api.get('/reservations/availability', { params: { date } });
  },

  async createReservation(payload) {
    return api.post('/reservations', payload);
  },

  async getReservations() {
    try {
      const res = await api.get('/reservations');
      return Array.isArray(res?.reservations) ? res.reservations : [];
    } catch {
      return [];
    }
  },
};
