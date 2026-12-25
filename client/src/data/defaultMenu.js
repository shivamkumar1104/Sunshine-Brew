import heroImage from '../assets/images/cafe-interior-hero.jpg';
import matchaImg from '../assets/images/matcha-latte.jpg';
import toastLatteImg from '../assets/images/avocado-toast-latte.jpg';
import toastFloralImg from '../assets/images/avocado-toast-floral.jpg';
import friendsImg from '../assets/images/friends-coffee-house.jpg';
import aboutHeroImg from '../assets/images/about-interior-hero.jpg';

export const CUSTOM_MENU_STORAGE_KEY = 'sunshine_brew_custom_menu_v1';

export const PRESET_MENU_IMAGES = [
  { label: 'Café Interior & Brew', url: heroImage },
  { label: 'Matcha Latte', url: matchaImg },
  { label: 'Avocado Toast & Latte', url: toastLatteImg },
  { label: 'Floral Avocado Tartine', url: toastFloralImg },
  { label: 'Friends & Coffee Table', url: friendsImg },
  { label: 'Roastery Lounge', url: aboutHeroImg },
];

export const DEFAULT_MENU_ITEMS = [
  {
    id: 'bev-chocolate-coffee',
    name: 'Signature Chocolate Coffee',
    category: 'Beverages',
    description:
      'Our renowned blend of artisanal espresso and rich, ethically sourced dark chocolate, topped with velvet-steamed almond milk and raw cacao dust.',
    price_inr: 450,
    image_url: toastLatteImg,
    is_vegan: 1,
    is_gluten_free: 1,
    badge: 'House Specialty',
    is_featured: 1,
    dietary_note: 'Vegan Option Available',
  },
  {
    id: 'bev-iced-matcha',
    name: 'Ceremonial Iced Matcha Latte',
    category: 'Beverages',
    description:
      'First-harvest Uji ceremonial grade matcha whisked smooth to order and poured over chilled oat milk.',
    price_inr: 350,
    image_url: matchaImg,
    is_vegan: 1,
    is_gluten_free: 1,
    badge: 'Popular',
    is_featured: 1,
    dietary_note: 'Vegan · Gluten-Free',
  },
  {
    id: 'bev-single-origin-pour',
    name: 'Single-Origin Pour Over',
    category: 'Beverages',
    description:
      'Hand-poured Chikmagalur micro-lot with tasting notes of toasted hazelnut, blood orange, and warm caramel.',
    price_inr: 280,
    image_url: heroImage,
    is_vegan: 1,
    is_gluten_free: 1,
    badge: 'Roaster Pick',
    is_featured: 1,
    dietary_note: 'Vegan · Gluten-Free',
  },
  {
    id: 'str-avocado-toast',
    name: 'Artisan Avocado Toast',
    category: 'Starters',
    description:
      'Country sourdough topped with smashed avocado, heirloom cherry tomatoes, edible blossoms, and aged balsamic glaze.',
    price_inr: 480,
    image_url: toastFloralImg,
    is_vegan: 1,
    is_gluten_free: 0,
    badge: 'Best Seller',
    is_featured: 1,
    dietary_note: 'Vegan',
  },
  {
    id: 'str-truffle-mushroom-crostini',
    name: 'Wild Mushroom & Herb Crostini',
    category: 'Starters',
    description:
      'Char-grilled artisanal baguette rubbed with roasted garlic and topped with thyme-seared cremini mushrooms.',
    price_inr: 420,
    image_url: toastLatteImg,
    is_vegan: 1,
    is_gluten_free: 0,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'main-harvest-bowl',
    name: 'Golden Harvest Grain Bowl',
    category: 'Main Course',
    description:
      'Warm quinoa, roasted heirloom carrots, charred broccoli, spiced chickpeas, and lemon-tahini drizzle.',
    price_inr: 560,
    image_url: toastFloralImg,
    is_vegan: 1,
    is_gluten_free: 1,
    badge: 'Wholesome',
    is_featured: 1,
    dietary_note: 'Vegan · Gluten-Free',
  },
  {
    id: 'main-pesto-sourdough-melt',
    name: 'Roasted Pepper & Pesto Panino',
    category: 'Main Course',
    description:
      'Pressed sourdough sandwich layered with house basil-walnut pesto, charred bell peppers, and cashew mozzarella.',
    price_inr: 520,
    image_url: friendsImg,
    is_vegan: 1,
    is_gluten_free: 0,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'des-cacao-tart',
    name: 'Dark Cacao & Hazelnut Tart',
    category: 'Desserts',
    description:
      'Silky single-origin dark chocolate ganache over a toasted hazelnut almond crust.',
    price_inr: 380,
    image_url: aboutHeroImg,
    is_vegan: 1,
    is_gluten_free: 1,
    badge: null,
    is_featured: 0,
    dietary_note: 'Vegan · Gluten-Free',
  },
  {
    id: 'des-cardamom-bun',
    name: 'Cardamom Morning Bun',
    category: 'Desserts',
    description:
      'Flaky laminated pastry braided with freshly ground green cardamom, muscovado sugar, and flaky sea salt.',
    price_inr: 240,
    image_url: toastLatteImg,
    is_vegan: 1,
    is_gluten_free: 0,
    badge: 'Fresh Daily',
    is_featured: 0,
    dietary_note: 'Vegan',
  },
  {
    id: 'spc-sunshine-platter',
    name: 'Sunshine Heritage Sharing Platter',
    category: 'Specials',
    description:
      'A curated tasting board featuring sourdough crostini, spiced hummus, roasted seasonal vegetables, and two ceremonial matcha lattes.',
    price_inr: 1150,
    image_url: friendsImg,
    is_vegan: 1,
    is_gluten_free: 0,
    badge: "Chef's Special",
    is_featured: 1,
    dietary_note: 'Vegan',
  },
];

export function getCustomMenuItems() {
  try {
    const raw = localStorage.getItem(CUSTOM_MENU_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCustomMenuItem(item) {
  const existing = getCustomMenuItems();
  const updated = [item, ...existing.filter((x) => x.id !== item.id)];
  try {
    localStorage.setItem(CUSTOM_MENU_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage errors
  }
  return updated;
}

export function filterLocalMenuItems(items, { category, dietary, search } = {}) {
  return items.filter((item) => {
    if (category && category !== 'All' && item.category !== category) return false;
    if (dietary === 'vegan' && !item.is_vegan) return false;
    if (dietary === 'gluten-free' && !item.is_gluten_free) return false;
    if (search && search.trim()) {
      const q = search.trim().toLowerCase();
      const hit =
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.category && item.category.toLowerCase().includes(q));
      if (!hit) return false;
    }
    return true;
  });
}
