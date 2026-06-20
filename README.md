# PhonixGH Store 🇬🇭

Ghana's #1 Phone & Electronics Online Store — built with pure HTML, CSS & JavaScript.

## 🚀 How to Run

Just open `index.html` in your browser — **no server or npm required!**

Or use Live Server in VS Code for best experience.

## 📁 File Structure

```
phonixgh-store/
├── index.html          ← Main store (all pages in one SPA)
├── admin.html          ← Admin dashboard
├── css/
│   └── style.css       ← All styles, dark mode, responsive
└── js/
    ├── storage.js      ← localStorage service + ImgBB upload + seed data
    ├── app.js          ← Main app logic (cart, products, checkout, etc.)
    └── admin.js        ← Admin dashboard logic
```

## 🔐 Admin Access

- URL: `admin.html`
- Default Password: `phonix2024`

## 💛 Payment Details

- MoMo Number: **0549703320** (MTN Mobile Money)
- WhatsApp: **0549703320**
- Free delivery on orders above **GHS 500**

## 🛒 Features

### Customer Store
- ✅ Home page with hero, categories, featured products, new arrivals
- ✅ Product detail with image gallery, stock, add to cart, buy now
- ✅ Cart sidebar + full cart page with qty controls
- ✅ Wishlist sidebar + page
- ✅ Checkout with delivery form + MoMo payment section
- ✅ WhatsApp order confirmation (auto-opens with pre-filled message)
- ✅ Payment screenshot upload via ImgBB API
- ✅ MoMo reference ID collection
- ✅ Order tracking by order number
- ✅ Product search
- ✅ Category filtering
- ✅ Price sorting
- ✅ Discount/promo codes (SAVE10, PHONIX20, FLAT50)
- ✅ Recently viewed products
- ✅ Quick view modal
- ✅ Dark mode
- ✅ Toast notifications
- ✅ Mobile responsive + bottom navigation
- ✅ Loading skeletons
- ✅ Empty states

### Admin Dashboard
- ✅ Password protected login
- ✅ Dashboard with stats (orders, revenue, pending, delivered)
- ✅ Product management (add, edit, delete, image upload via ImgBB)
- ✅ Order management (view, filter, search, update status)
- ✅ Customer list with order history and total spent
- ✅ Category management (add, edit, delete)
- ✅ Store settings (WhatsApp, MoMo, delivery fees)
- ✅ Mobile responsive sidebar

## 🎨 Promo Codes

| Code      | Discount        |
|-----------|-----------------|
| SAVE10    | 10% off         |
| PHONIX20  | 20% off         |
| FLAT50    | GHS 50 flat off |

## 📦 Order Status Flow

Pending → Paid → Processing → Shipped → Delivered

## 🖼 Image Upload

Uses ImgBB API (key: `bdd12743a2e929bcdd4a6843dea9295e`)
- Admin can upload product images
- Customers can upload payment screenshots

## 📱 WhatsApp Integration

Orders auto-generate a pre-filled WhatsApp message to `+233549703320` when customer clicks "I Have Paid — Place Order".

## 🌙 Dark Mode

Toggleable via the moon icon in the navbar. Preference is saved in localStorage.

---

Built for PhonixGH Store 🇬🇭 | All data stored in browser localStorage
