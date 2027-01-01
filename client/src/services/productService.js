import api from './api';
import { DEFAULT_MENU_ITEMS, filterLocalMenuItems, getCustomMenuItems } from '@/data/defaultMenu';

let cachedMenuItems = null;

function getLocalMenu(filters = {}) {
  const base = cachedMenuItems || [...getCustomMenuItems(), ...DEFAULT_MENU_ITEMS];
  return filterLocalMenuItems(base, filters);
}

export const productService = {
  getLocal(filters = {}) {
    return getLocalMenu(filters);
  },

  async getAll({ category = 'All', dietary = 'all', search = '' } = {}) {
    try {
      const params = {};
      if (category && category !== 'All') params.category = category;
      if (dietary && dietary !== 'all') params.dietary = dietary;
      if (search && search.trim()) params.search = search.trim();
      const res = await api.get('/menu', { params, timeout: 3000 });
      const items = Array.isArray(res?.items) ? res.items : [];
      if (items.length > 0) {
        if ((!category || category === 'All') && (!dietary || dietary === 'all') && !search) {
          cachedMenuItems = items;
        }
        return items;
      }
    } catch {
      // Fallback to local defaults immediately when backend is unavailable
    }
    return getLocalMenu({ category, dietary, search });
  },

  async getById(id) {
    const localMatch = getLocalMenu().find((item) => String(item.id) === String(id));
    if (localMatch) return localMatch;
    const items = await this.getAll();
    return items.find((item) => String(item.id) === String(id)) || null;
  },

  async create(payload) {
    cachedMenuItems = null;
    return api.post('/menu', payload);
  },

  async getFavorites() {
    try {
      const res = await api.get('/favorites', { timeout: 3000 });
      return res?.ids || [];
    } catch {
      return [];
    }
  },

  async toggleFavorite(itemId) {
    return api.post('/favorites/toggle', { itemId });
  },
};
