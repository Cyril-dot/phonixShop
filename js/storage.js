// ===== STORAGE SERVICE =====
const StorageService = {
  // Products
  getProducts: () => JSON.parse(localStorage.getItem('phonix_products') || '[]'),
  saveProducts: (data) => localStorage.setItem('phonix_products', JSON.stringify(data)),

  // Orders
  getOrders: () => JSON.parse(localStorage.getItem('phonix_orders') || '[]'),
  saveOrders: (data) => localStorage.setItem('phonix_orders', JSON.stringify(data)),
  addOrder: (order) => {
    const orders = StorageService.getOrders();
    orders.unshift(order);
    StorageService.saveOrders(orders);
  },
  updateOrder: (id, updates) => {
    const orders = StorageService.getOrders();
    const idx = orders.findIndex(o => o.id === id);
    if (idx !== -1) { orders[idx] = { ...orders[idx], ...updates }; StorageService.saveOrders(orders); }
  },

  // Cart
  getCart: () => JSON.parse(localStorage.getItem('phonix_cart') || '[]'),
  saveCart: (data) => localStorage.setItem('phonix_cart', JSON.stringify(data)),
  addToCart: (product, qty = 1) => {
    const cart = StorageService.getCart();
    const existing = cart.find(i => i.id === product.id);
    if (existing) { existing.qty = Math.min(existing.qty + qty, product.stock || 99); }
    else { cart.push({ ...product, qty }); }
    StorageService.saveCart(cart);
    return cart;
  },
  removeFromCart: (productId) => {
    const cart = StorageService.getCart().filter(i => i.id !== productId);
    StorageService.saveCart(cart);
    return cart;
  },
  updateCartQty: (productId, qty) => {
    const cart = StorageService.getCart();
    const item = cart.find(i => i.id === productId);
    if (item) { item.qty = qty; if (item.qty <= 0) return StorageService.removeFromCart(productId); }
    StorageService.saveCart(cart);
    return cart;
  },
  clearCart: () => localStorage.setItem('phonix_cart', '[]'),

  // Wishlist
  getWishlist: () => JSON.parse(localStorage.getItem('phonix_wishlist') || '[]'),
  saveWishlist: (data) => localStorage.setItem('phonix_wishlist', JSON.stringify(data)),
  toggleWishlist: (product) => {
    const list = StorageService.getWishlist();
    const idx = list.findIndex(i => i.id === product.id);
    if (idx !== -1) { list.splice(idx, 1); }
    else { list.push(product); }
    StorageService.saveWishlist(list);
    return list;
  },
  isWishlisted: (id) => StorageService.getWishlist().some(i => i.id === id),

  // Categories
  getCategories: () => JSON.parse(localStorage.getItem('phonix_categories') || '[]'),
  saveCategories: (data) => localStorage.setItem('phonix_categories', JSON.stringify(data)),

  // Settings
  getSettings: () => JSON.parse(localStorage.getItem('phonix_settings') || '{}'),
  saveSettings: (data) => localStorage.setItem('phonix_settings', JSON.stringify(data)),

  // Payments
  getPayments: () => JSON.parse(localStorage.getItem('phonix_payments') || '[]'),
  savePayments: (data) => localStorage.setItem('phonix_payments', JSON.stringify(data)),
  addPayment: (payment) => {
    const payments = StorageService.getPayments();
    payments.unshift(payment);
    StorageService.savePayments(payments);
  },

  // Recently Viewed
  getRecentlyViewed: () => JSON.parse(localStorage.getItem('phonix_rv') || '[]'),
  addRecentlyViewed: (product) => {
    let rv = StorageService.getRecentlyViewed();
    rv = rv.filter(i => i.id !== product.id);
    rv.unshift(product);
    if (rv.length > 10) rv = rv.slice(0, 10);
    localStorage.setItem('phonix_rv', JSON.stringify(rv));
  },

  // Discount codes
  getDiscounts: () => ({
    'SAVE10': { type: 'percent', value: 10, label: '10% OFF' },
    'PHONIX20': { type: 'percent', value: 20, label: '20% OFF' },
    'FLAT50': { type: 'fixed', value: 50, label: 'GHS 50 OFF' }
  }),
  applyDiscount: (code, total) => {
    const discounts = StorageService.getDiscounts();
    const d = discounts[code.toUpperCase()];
    if (!d) return null;
    const savings = d.type === 'percent' ? (total * d.value / 100) : d.value;
    return { ...d, savings: Math.min(savings, total) };
  },

  // Generate Order ID
  generateOrderId: () => {
    const ts = Date.now().toString(36).toUpperCase();
    const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `PGH-${ts}-${rand}`;
  },

  // Admin
  isAdminLoggedIn: () => sessionStorage.getItem('phonix_admin') === 'true',
  adminLogin: (pass) => {
    if (pass === 'phonix2024') { sessionStorage.setItem('phonix_admin', 'true'); return true; }
    return false;
  },
  adminLogout: () => sessionStorage.removeItem('phonix_admin')
};

// ===== IMGBB UPLOAD SERVICE =====
const ImgBBService = {
  apiKey: 'bdd12743a2e929bcdd4a6843dea9295e',

  async upload(file) {
    const formData = new FormData();
    formData.append('image', file);

    const response = await fetch(
      `https://api.imgbb.com/1/upload?key=${this.apiKey}`,
      { method: 'POST', body: formData }
    );

    const data = await response.json();
    if (!data.success) throw new Error('Upload failed');

    return {
      url: data.data.url,
      display_url: data.data.display_url,
      delete_url: data.data.delete_url,
      thumb: data.data.thumb?.url
    };
  }
};

// ===== DEFAULT DATA SEEDER =====
function seedDefaultData() {
  if (StorageService.getProducts().length > 0) return;

  const categories = [
    { id: 'c1', name: 'Smartphones', icon: '📱', color: '#FF6B00' },
    { id: 'c2', name: 'Accessories', icon: '🎧', color: '#3B82F6' },
    { id: 'c3', name: 'Laptops', icon: '💻', color: '#8B5CF6' },
    { id: 'c4', name: 'Tablets', icon: '📟', color: '#10B981' },
    { id: 'c5', name: 'Smartwatches', icon: '⌚', color: '#F59E0B' },
    { id: 'c6', name: 'Audio', icon: '🎵', color: '#EC4899' }
  ];

  const products = [
    {
      id: 'p1', name: 'Samsung Galaxy A54 5G', category: 'c1',
      price: 2200, oldPrice: 2600, stock: 15,
      image: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80',
      images: [
        'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=400&q=80',
        'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&q=80'
      ],
      description: 'The Samsung Galaxy A54 5G features a stunning 6.4-inch Super AMOLED display, 50MP main camera, 5G connectivity, and a long-lasting 5000mAh battery. Perfect for everyday use.',
      badge: 'Hot', rating: 4.5, reviews: 128, isNew: false
    },
    {
      id: 'p2', name: 'iPhone 13 (128GB)', category: 'c1',
      price: 5499, oldPrice: 6200, stock: 8,
      image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&q=80',
      images: [
        'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400&q=80',
        'https://images.unsplash.com/photo-1591337676887-a217a6970a8a?w=400&q=80'
      ],
      description: 'Apple iPhone 13 with A15 Bionic chip, dual 12MP camera system, 5G, and 12-hour video playback. Available in multiple colors.',
      badge: 'Sale', rating: 4.8, reviews: 342, isNew: false
    },
    {
      id: 'p3', name: 'Tecno Spark 20 Pro', category: 'c1',
      price: 1100, oldPrice: null, stock: 25,
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80',
      images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80'],
      description: 'Tecno Spark 20 Pro with 50MP AI Camera, 6.78" FHD+ display, 5000mAh battery, and Android 13. Value for money smartphone.',
      badge: 'New', rating: 4.2, reviews: 67, isNew: true
    },
    {
      id: 'p4', name: 'AirPods Pro (2nd Gen)', category: 'c2',
      price: 2800, oldPrice: 3200, stock: 12,
      image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80',
      images: ['https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400&q=80'],
      description: 'Apple AirPods Pro with Active Noise Cancellation, Transparency mode, Adaptive EQ, and up to 30 hours of battery life.',
      badge: '', rating: 4.9, reviews: 215, isNew: false
    },
    {
      id: 'p5', name: 'Samsung Galaxy Watch 6', category: 'c5',
      price: 1800, oldPrice: 2100, stock: 10,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80',
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80'],
      description: 'Samsung Galaxy Watch 6 with advanced health monitoring, 40mm case, BioActive Sensor, and 40 hours battery life.',
      badge: '', rating: 4.4, reviews: 89, isNew: false
    },
    {
      id: 'p6', name: 'JBL Tune 760NC Headphones', category: 'c6',
      price: 780, oldPrice: 950, stock: 20,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80',
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80'],
      description: 'JBL Tune 760NC wireless headphones with Active Noise Cancellation, 35-hour battery, and multi-point connection.',
      badge: 'Sale', rating: 4.3, reviews: 156, isNew: false
    },
    {
      id: 'p7', name: 'iPad (10th Gen)', category: 'c4',
      price: 3600, oldPrice: null, stock: 6,
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
      images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80'],
      description: 'Apple iPad 10th generation with A14 Bionic chip, 10.9-inch Liquid Retina display, USB-C, 5G capable, and landscape front camera.',
      badge: 'New', rating: 4.7, reviews: 93, isNew: true
    },
    {
      id: 'p8', name: 'Anker Power Bank 26800mAh', category: 'c2',
      price: 350, oldPrice: 420, stock: 30,
      image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80',
      images: ['https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&q=80'],
      description: 'Anker 26800mAh Power Bank with 65W PD fast charging, can charge MacBook, iPad, and iPhone simultaneously.',
      badge: '', rating: 4.6, reviews: 204, isNew: false
    }
  ];

  StorageService.saveCategories(categories);
  StorageService.saveProducts(products);
  StorageService.saveSettings({
    storeName: 'PhonixGH Store',
    whatsapp: '233549703320',
    momoNumber: '0549703320',
    momoNetwork: 'MTN Mobile Money',
    currency: 'GHS',
    deliveryFee: 30,
    freeDeliveryThreshold: 500
  });
}
