# 🌸 DAEMA'S ESSENCE — Next.js E-Commerce Store

A luxury beauty & cosmetics e-commerce website built with Next.js 14, Tailwind CSS, and Paystack.

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Then open `.env.local` and fill in your values:

| Variable                    | Where to get it                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`      | Your deployed URL (e.g. `https://velourbeauty.com`)                                  |
| `NEXT_PUBLIC_STORE_NAME`    | Your store name                                                                      |
| `NEXT_PUBLIC_STORE_EMAIL`   | Your contact email                                                                   |
| `NEXT_PUBLIC_STORE_PHONE`   | Your phone number                                                                    |
| `NEXT_PUBLIC_STORE_ADDRESS` | Your address                                                                         |
| `NEXT_PUBLIC_CURRENCY_CODE` | Currency code used by Paystack (`NGN`, `USD`, `EUR`, etc.)                           |
| `PAYSTACK_SECRET_KEY`       | [Paystack Dashboard → API Keys](https://dashboard.paystack.com/#/settings/developer) |
| `PAYSTACK_WEBHOOK_SECRET`   | [Paystack Dashboard → Webhooks](https://dashboard.paystack.com/settings/webhooks)    |

### 3. Run the development server

```bash
npm run dev
```

Visit `http://localhost:3000`

---

## 📦 Updating Your Inventory

**Everything lives in one file: `data/products.js`**

To add a new product, copy this template and paste it into the `products` array:

```js
{
  id: 'my-new-product',           // unique slug (no spaces)
  name: 'My Product Name',
  brand: 'Brand Name',
  category: 'perfume',            // perfume | lipgloss | glasses | cosmetics | skincare
  price: 15000,                   // price in your currency (numbers only)
  image: 'https://...',           // product image URL
  images: ['https://...'],        // optional extra images
  description: 'Short description shown in product listing.',
  details: 'Longer description shown on the product page.',
  tags: ['tag1', 'tag2'],
  inStock: true,                  // true = available, false = sold out
  featured: true,                 // true = shown in Featured section on homepage
  badge: 'New',                   // New | Bestseller | Limited | Sale | null
  volume: '100ml',                // optional, for perfumes
  shade: 'Nude Pink',             // optional, for lip/cosmetics
},
```

To mark a product as sold out: set `inStock: false`
To remove a product: delete its `{...}` block from the array

---

## 💳 Paystack Setup

### Test payments

Paystack automatically provides test keys. Use any of these test cards:

- **Visa:** `4084 0343 1111 1111` | CVV: `123` | Date: Any future date
- **Mastercard:** `5531 8866 5592 1325` | CVV: `564` | Date: Any future date

### Webhook setup (optional)

Webhooks are optional for basic checkout flow. To enable them:

1. Go to [Paystack Dashboard → Settings → Webhooks](https://dashboard.paystack.com/settings/webhooks)
2. Add webhook URL: `https://yourdomain.com/api/webhook`
3. Copy the webhook secret to `PAYSTACK_WEBHOOK_SECRET` in `.env.local`

### Going live

1. Switch to your **live** Paystack keys in `.env.local` (keys starting with `pk_live_` and `sk_live_`)
2. Set `NEXT_PUBLIC_SITE_URL` to your production domain
3. Verify the webhook endpoint and secret in Paystack, if you enable webhooks
4. Test the checkout flow in production

---

## 🌍 Deploying to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Then add all your `.env.local` variables in the Vercel dashboard under **Project → Settings → Environment Variables**.

---

## 💰 Currency

This storefront now reads currency settings from environment variables.

Add or update these values in `.env.local`:

```env
NEXT_PUBLIC_CURRENCY_SYMBOL=₦
NEXT_PUBLIC_CURRENCY_CODE=NGN
```

Keep your product prices numeric in `data/products.js`. The symbol and currency code are configured at runtime.

---

## 🎨 Customisation

| What                         | Where                                             |
| ---------------------------- | ------------------------------------------------- |
| Store name, contact, address | `.env.local`                                      |
| Products & inventory         | `data/products.js`                                |
| Colors & fonts               | `tailwind.config.js` + `app/globals.css`          |
| Logo text                    | `components/Navbar.js` (search "VELOUR")          |
| Marquee banner text          | `components/Marquee.js`                           |
| Hero headline                | `components/Hero.js`                              |
| About section text           | `components/AboutSection.js`                      |
| Footer links                 | `components/Footer.js`                            |
| Shipping countries           | `app/api/checkout/route.js` → `allowed_countries` |

---

## 📂 Project Structure

```
glamstore/
├── app/
│   ├── api/
│   │   ├── checkout/route.js   ← Paystack payment initialization
│   │   ├── session/route.js    ← Retrieve order for invoice
│   │   └── webhook/route.js    ← Paystack webhook handler
│   ├── cart/page.js            ← Cart page
│   ├── products/
│   │   ├── page.js             ← All products page
│   │   └── [id]/page.js        ← Individual product page
│   ├── success/page.js         ← Post-payment invoice page
│   ├── layout.js               ← Root layout
│   └── globals.css             ← Global styles
├── components/
│   ├── Navbar.js               ← Navigation + cart icon
│   ├── CartDrawer.js           ← Slide-out cart
│   ├── Hero.js                 ← Homepage hero
│   ├── FeaturedSection.js      ← Featured products
│   ├── ProductGrid.js          ← Filterable grid
│   ├── ProductCard.js          ← Product card
│   ├── AboutSection.js         ← Brand story
│   ├── Marquee.js              ← Ticker banner
│   ├── Footer.js               ← Site footer
│   └── CustomCursor.js         ← Gold cursor
├── data/
│   └── products.js             ← ⭐ YOUR INVENTORY (edit this!)
├── lib/
│   └── cart-store.js           ← Zustand cart state
└── .env.example                ← Environment variable template
```
