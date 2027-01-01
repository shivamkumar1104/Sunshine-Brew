import express from 'express';
import cors from 'cors';
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import Razorpay from 'razorpay';
import { db } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
try {
  process.loadEnvFile(path.join(__dirname, '.env'));
} catch {
  // .env is optional if env vars are provided by host
}

const app = express();
const PORT = process.env.PORT || 4000;

function getRazorpayClient() {
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;
  if (!key_id || !key_secret) {
    return null;
  }
  return new Razorpay({ key_id, key_secret });
}

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sunshine-brew-api', timestamp: new Date().toISOString() });
});

app.get('/api/menu', (req, res) => {
  const { category, dietary, search } = req.query;
  let sql = 'SELECT * FROM menu_items WHERE 1=1';
  const params = [];

  if (category && category !== 'All') {
    sql += ' AND category = ?';
    params.push(category);
  }
  if (dietary === 'vegan') {
    sql += ' AND is_vegan = 1';
  } else if (dietary === 'gluten-free') {
    sql += ' AND is_gluten_free = 1';
  }
  if (search && String(search).trim()) {
    sql += ' AND (LOWER(name) LIKE ? OR LOWER(description) LIKE ?)';
    const term = `%${String(search).trim().toLowerCase()}%`;
    params.push(term, term);
  }

  sql += ' ORDER BY is_featured DESC, rowid ASC';
  const items = db.prepare(sql).all(...params);
  res.json({ items });
});

app.post('/api/menu', (req, res) => {
  const {
    name,
    category = 'Beverages',
    description = '',
    price_inr,
    price,
    image_url,
    image,
    is_vegan = false,
    is_gluten_free = false,
    badge = null,
    is_featured = false,
    dietary_note = '',
  } = req.body || {};

  if (!name || !String(name).trim() || !category || !String(category).trim()) {
    return res.status(400).json({ error: 'Name and category are required.' });
  }
  const numericPrice = Number(price_inr ?? price);
  if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
    return res.status(400).json({ error: 'Valid price in INR is required.' });
  }

  const slug = String(name)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 24);
  const id = `${slug || 'item'}-${crypto.randomBytes(2).toString('hex')}`;

  const noteParts = [];
  if (is_vegan) noteParts.push('Vegan');
  if (is_gluten_free) noteParts.push('Gluten-Free');
  const computedNote = String(dietary_note || '').trim() || noteParts.join(' · ') || 'Vegetarian';

  const fallbackImg = '/images/matcha-latte.jpg';

  const item = {
    id,
    name: String(name).trim(),
    category: String(category).trim() || 'Beverages',
    description: String(description || '').trim() || 'Crafted fresh at Sunshine Brew.',
    price_inr: Math.round(numericPrice),
    image_url: String(image_url || image || '').trim() || fallbackImg,
    is_vegan: is_vegan ? 1 : 0,
    is_gluten_free: is_gluten_free ? 1 : 0,
    badge: badge ? String(badge).trim() : null,
    is_featured: is_featured ? 1 : 0,
    dietary_note: computedNote,
  };

  try {
    db.prepare(`
      INSERT INTO menu_items (id, name, category, description, price_inr, image_url, is_vegan, is_gluten_free, badge, is_featured, dietary_note)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      item.id,
      item.name,
      item.category,
      item.description,
      item.price_inr,
      item.image_url,
      item.is_vegan,
      item.is_gluten_free,
      item.badge,
      item.is_featured,
      item.dietary_note
    );

    res.status(201).json({ item, id: item.id, name: item.name, category: item.category, price: item.price_inr });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/favorites', (_req, res) => {
  const rows = db.prepare(`
    SELECT m.* FROM menu_items m
    INNER JOIN favorites f ON f.item_id = m.id
  `).all();
  res.json({ items: rows, ids: rows.map((r) => r.id) });
});

app.post('/api/favorites/toggle', (req, res) => {
  const { itemId } = req.body || {};
  if (!itemId) return res.status(400).json({ error: 'itemId is required' });

  const existing = db.prepare('SELECT item_id FROM favorites WHERE item_id = ?').get(itemId);
  if (existing) {
    db.prepare('DELETE FROM favorites WHERE item_id = ?').run(itemId);
    return res.json({ favorited: false, itemId });
  }
  db.prepare('INSERT INTO favorites (item_id) VALUES (?)').run(itemId);
  return res.json({ favorited: true, itemId });
});

app.get('/api/orders', (_req, res) => {
  const rows = db.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 20').all();
  const orders = rows.map((row) => ({
    ...row,
    items: JSON.parse(row.items_json),
  }));
  res.json({ orders });
});

app.post('/api/orders', (req, res) => {
  const { customerName, phone, streetAddress, deliveryInstructions, paymentMethod, items } = req.body || {};

  if (!customerName || !phone || !streetAddress) {
    return res.status(400).json({ error: 'Full name, phone number, and street address are required.' });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Your cart is empty.' });
  }

  let subtotal = 0;
  const resolvedItems = [];
  const findItem = db.prepare('SELECT id, name, price_inr, image_url FROM menu_items WHERE id = ?');

  for (const entry of items) {
    const qty = Math.max(1, Math.min(20, Number(entry.quantity) || 1));
    const menuItem = findItem.get(entry.id);
    if (!menuItem) {
      return res.status(400).json({ error: `Menu item not found: ${entry.id}` });
    }
    subtotal += menuItem.price_inr * qty;
    resolvedItems.push({
      id: menuItem.id,
      name: menuItem.name,
      price_inr: menuItem.price_inr,
      image_url: menuItem.image_url,
      quantity: qty,
    });
  }

  const taxes = 0;
  const deliveryFee = subtotal >= 1000 ? 0 : 40;
  const total = Math.round((subtotal + deliveryFee) * 100) / 100;
  const id = `ORD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const createdAt = new Date().toISOString();

  db.prepare(`
    INSERT INTO orders (id, customer_name, phone, street_address, delivery_instructions, payment_method, items_json, subtotal_inr, taxes_inr, delivery_fee_inr, total_inr, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'confirmed', ?)
  `).run(
    id,
    String(customerName).trim(),
    String(phone).trim(),
    String(streetAddress).trim(),
    deliveryInstructions ? String(deliveryInstructions).trim() : '',
    paymentMethod || 'card',
    JSON.stringify(resolvedItems),
    subtotal,
    taxes,
    deliveryFee,
    total,
    createdAt
  );

  res.status(201).json({
    order: {
      id,
      customerName,
      phone,
      streetAddress,
      deliveryInstructions: deliveryInstructions || '',
      paymentMethod: paymentMethod || 'card',
      items: resolvedItems,
      subtotal_inr: subtotal,
      taxes_inr: taxes,
      delivery_fee_inr: deliveryFee,
      total_inr: total,
      status: 'confirmed',
      created_at: createdAt,
    },
  });
});

const TIME_SLOTS = [
  { time: '12:00 PM', period: 'lunch', baseStatus: 'unavailable' },
  { time: '12:30 PM', period: 'lunch', baseStatus: 'unavailable' },
  { time: '1:00 PM', period: 'lunch', baseStatus: 'available' },
  { time: '1:30 PM', period: 'lunch', baseStatus: 'available' },
  { time: '2:00 PM', period: 'lunch', baseStatus: 'available' },
  { time: '6:00 PM', period: 'dinner', baseStatus: 'available' },
  { time: '6:30 PM', period: 'dinner', baseStatus: 'high-demand' },
  { time: '7:00 PM', period: 'dinner', baseStatus: 'available' },
  { time: '7:30 PM', period: 'dinner', baseStatus: 'available' },
  { time: '8:00 PM', period: 'dinner', baseStatus: 'unavailable' },
];

app.get('/api/reservations/availability', (req, res) => {
  const { date } = req.query;
  const targetDate = date || new Date().toISOString().slice(0, 10);

  const bookedCounts = db.prepare(`
    SELECT time_slot, COUNT(*) as cnt
    FROM reservations
    WHERE res_date = ?
    GROUP BY time_slot
  `).all(targetDate);

  const countMap = Object.fromEntries(bookedCounts.map((r) => [r.time_slot, r.cnt]));

  const slots = TIME_SLOTS.map((slot) => {
    const booked = countMap[slot.time] || 0;
    let status = slot.baseStatus;
    if (status === 'available' && booked >= 3) status = 'high-demand';
    if (booked >= 6) status = 'unavailable';
    return {
      time: slot.time,
      period: slot.period,
      status,
      bookedCount: booked,
    };
  });

  res.json({ date: targetDate, slots });
});

app.get('/api/reservations', (_req, res) => {
  const reservations = db.prepare('SELECT * FROM reservations ORDER BY created_at DESC LIMIT 20').all();
  res.json({ reservations });
});

app.post('/api/reservations', (req, res) => {
  const { resDate, timeSlot, partySize, firstName, lastName, email, phone, specialRequests } = req.body || {};

  if (!resDate || !timeSlot || !partySize || !firstName || !lastName || !email || !phone) {
    return res.status(400).json({ error: 'All required guest and booking fields must be filled.' });
  }

  const slotMeta = TIME_SLOTS.find((s) => s.time === timeSlot);
  if (!slotMeta || slotMeta.baseStatus === 'unavailable') {
    return res.status(409).json({ error: `Time slot ${timeSlot} is unavailable.` });
  }

  const id = `RES-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const createdAt = new Date().toISOString();
  const status = slotMeta.baseStatus === 'high-demand' ? 'waitlist-priority' : 'confirmed';

  db.prepare(`
    INSERT INTO reservations (id, res_date, time_slot, party_size, first_name, last_name, email, phone, special_requests, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    resDate,
    timeSlot,
    partySize,
    String(firstName).trim(),
    String(lastName).trim(),
    String(email).trim(),
    String(phone).trim(),
    specialRequests ? String(specialRequests).trim() : '',
    status,
    createdAt
  );

  res.status(201).json({
    reservation: {
      id,
      resDate,
      timeSlot,
      partySize,
      firstName,
      lastName,
      email,
      phone,
      specialRequests: specialRequests || '',
      status,
      createdAt,
    },
  });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  const createdAt = new Date().toISOString();
  const info = db.prepare(`
    INSERT INTO contact_messages (name, email, message, created_at)
    VALUES (?, ?, ?, ?)
  `).run(String(name).trim(), String(email).trim(), String(message).trim(), createdAt);

  res.status(201).json({
    ok: true,
    id: Number(info.lastInsertRowid),
    message: 'Message sent successfully! We will get back to you soon.',
  });
});

app.post('/api/newsletter', (req, res) => {
  const { email } = req.body || {};
  if (!email || !String(email).includes('@')) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }

  const normalized = String(email).trim().toLowerCase();
  const createdAt = new Date().toISOString();
  db.prepare(`
    INSERT OR IGNORE INTO newsletter_subscribers (email, created_at)
    VALUES (?, ?)
  `).run(normalized, createdAt);

  res.status(201).json({ ok: true, email: normalized, message: 'Subscribed to Sunshine Brew Coffee House updates!' });
});

// 1. Create a Razorpay order
app.post('/api/payment/create-order', async (req, res) => {
  try {
    const razorpay = getRazorpayClient();
    if (!razorpay) {
      return res.status(500).json({ error: 'Razorpay credentials are not configured on the server.' });
    }
    const { amount } = req.body || {};
    if (!amount || Number(amount) <= 0) {
      return res.status(400).json({ error: 'Valid amount is required.' });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(Number(amount) * 100), // convert INR to paise
      currency: 'INR',
      receipt: `sb_order_${Date.now()}`,
    });

    res.json(order);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. Verify Razorpay payment signature after checkout
app.post('/api/payment/verify', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  const secret = process.env.RAZORPAY_KEY_SECRET;

  if (!secret) {
    return res.status(500).json({ verified: false, error: 'Razorpay secret is not configured.' });
  }
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
    return res.status(400).json({ verified: false, error: 'Missing Razorpay payment fields.' });
  }

  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest('hex');

  if (expectedSignature === razorpay_signature) {
    return res.json({ verified: true, paymentId: razorpay_payment_id });
  }

  return res.status(400).json({ verified: false, error: 'Invalid payment signature.' });
});

const clientDist = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(clientDist, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Sunshine Brew Coffee House API server listening on http://localhost:${PORT}`);
});
