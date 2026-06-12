/**
 * ╔══════════════════════════════════════════════════════════╗
 * ║          GLAMSTORE — PRODUCT INVENTORY                  ║
 * ║  Edit this file to update products, prices, & stock.    ║
 * ║  No code knowledge needed — just update the values!     ║
 * ╚══════════════════════════════════════════════════════════╝
 *
 * FIELDS:
 *  id         — unique slug (no spaces, use hyphens)
 *  name       — product display name
 *  brand      — brand name
 *  category   — "perfume" | "lipgloss" | "glasses" | "cosmetics" | "skincare"
 *  price      — price in your currency (number, e.g. 49.99)
 *  currency   — "USD" | "NGN" | "GBP" | "EUR" etc.
 *  image      — URL to product image (Unsplash, Cloudinary, etc.)
 *  images     — array of additional images for gallery
 *  description — short description shown in listing
 *  details    — longer description for product page
 *  tags       — array of keywords (used for search/filter)
 *  inStock    — true | false
 *  featured   — true | false  (shown in Hero / Featured section)
 *  badge      — optional label: "New" | "Bestseller" | "Limited" | "Sale"
 *  discount   — optional discount % (e.g. 20 = 20% off — show strikethrough)
 *  volume     — optional (for perfumes): "50ml" | "100ml" etc.
 *  shade      — optional (for lip/cosmetics): shade name
 */

export const CURRENCY_SYMBOL = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "₦";
export const CURRENCY_CODE = process.env.NEXT_PUBLIC_CURRENCY_CODE || "NGN";

export const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "perfume", label: "Perfumes" },
  { id: "lipgloss", label: "Lip Gloss" },
  { id: "glasses", label: "Eyewear" },
  { id: "cosmetics", label: "Cosmetics" },
  { id: "skincare", label: "Skincare" },
];

export const products = [
  // ─── PERFUMES ──────────────────────────────────────────────
  {
    id: "velour-noir",
    name: "Velour Noir",
    brand: "Maison de Luxe",
    category: "perfume",
    price: 45000,
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80",
    ],
    description:
      "A dark, sultry blend of oud, black rose, and amber that commands every room.",
    details:
      "Inspired by midnight in Marrakech, Velour Noir opens with bergamot and black pepper, then unfolds into a heart of Bulgarian rose, jasmine, and precious oud. The dry-down is a warm embrace of amber, sandalwood, and musk. Long-lasting — 8–12 hours wear.",
    tags: ["oud", "dark", "floral", "oriental", "luxury"],
    inStock: true,
    featured: true,
    badge: "Bestseller",
    volume: "100ml",
  },
  {
    id: "blush-elixir",
    name: "Blush Elixir",
    brand: "Parfums Rose",
    category: "perfume",
    price: 32000,
    image:
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80",
    ],
    description: "A feminine floral bouquet of peony, white musk, and vanilla.",
    details:
      "Fresh and romantic. Top notes of pink peony and raspberry open into a floral heart of jasmine and tuberose, settling into a soft base of white musk, vanilla, and cedarwood. Perfect for everyday wear.",
    tags: ["floral", "fresh", "feminine", "vanilla"],
    inStock: true,
    featured: true,
    badge: "New",
    volume: "50ml",
  },
  {
    id: "golden-oud",
    name: "Golden Oud",
    brand: "Arabian Essence",
    category: "perfume",
    price: 67000,
    image:
      "https://images.unsplash.com/photo-1583467875263-d9e42e1a3765?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1583467875263-d9e42e1a3765?w=600&q=80",
    ],
    description:
      "Premium aged oud with saffron, rose, and patchouli. An heirloom scent.",
    details:
      "Crafted from the finest aged oud sourced from Southeast Asia. Saffron and rose petals add a golden warmth, while patchouli and vetiver anchor this majestic fragrance. A statement for those who understand true luxury.",
    tags: ["oud", "saffron", "luxury", "oriental", "unisex"],
    inStock: true,
    featured: false,
    badge: "Limited",
    volume: "75ml",
  },

  // ─── LIP GLOSS ─────────────────────────────────────────────
  {
    id: "velvet-kiss-nude",
    name: "Velvet Kiss — Nude",
    brand: "Glow Lab",
    category: "lipgloss",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1586495777744-4e6232bf2864?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1586495777744-4e6232bf2864?w=600&q=80",
    ],
    description:
      "Non-sticky, high-shine gloss with a plumping formula. Nude Latte shade.",
    details:
      "Infused with hyaluronic acid and vitamin E, this gloss hydrates while giving a full-bodied glossy finish. Long-lasting 6-hour wear. Non-sticky texture. Cruelty-free and vegan.",
    tags: ["nude", "glossy", "plumping", "vegan"],
    inStock: true,
    featured: true,
    badge: "Bestseller",
    shade: "Nude Latte",
  },
  {
    id: "velvet-kiss-berry",
    name: "Velvet Kiss — Berry",
    brand: "Glow Lab",
    category: "lipgloss",
    price: 8500,
    image:
      "https://images.unsplash.com/photo-1512207521280-a40ab4bef2b6?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1512207521280-a40ab4bef2b6?w=600&q=80",
    ],
    description: "Plush berry gloss with a juicy finish. Bold yet wearable.",
    details:
      "The same plumping formula as Nude, now in a statement berry shade. Perfect for evenings out or whenever you want a pop of colour. Infused with peptides for a natural plumping effect.",
    tags: ["berry", "bold", "glossy", "plumping"],
    inStock: true,
    featured: false,
    badge: "New",
    shade: "Berry Rush",
  },

  // ─── EYEWEAR ───────────────────────────────────────────────
  {
    id: "onyx-cat-eye",
    name: "Onyx Cat-Eye",
    brand: "Vue Couture",
    category: "glasses",
    price: 28000,
    image:
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80",
    ],
    description:
      "Dramatic cat-eye frames in matte black acetate. UV400 polarised lenses.",
    details:
      "Handcrafted from premium Italian acetate with spring-hinge temples for all-day comfort. UV400 polarised CR-39 lenses protect your eyes while elevating any look. Unisex fit.",
    tags: ["sunglasses", "cat-eye", "black", "UV400", "polarised"],
    inStock: true,
    featured: true,
    badge: "New",
  },
  {
    id: "gold-rimless",
    name: "Aurore Rimless",
    brand: "Vue Couture",
    category: "glasses",
    price: 34000,
    image:
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
    ],
    description:
      "Barely-there rimless frames with gold temples. Effortless elegance.",
    details:
      "Ultra-lightweight titanium temples finished in 18k gold PVD coating. Rimless design with anti-reflective, anti-scratch lenses. Pairs beautifully with any outfit from boardroom to brunch.",
    tags: ["rimless", "gold", "minimalist", "elegant", "titanium"],
    inStock: true,
    featured: false,
    badge: "Bestseller",
  },

  // ─── COSMETICS ─────────────────────────────────────────────
  {
    id: "silk-foundation-30",
    name: "Silk Veil Foundation — Shade 30",
    brand: "Atelier Visage",
    category: "cosmetics",
    price: 18500,
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
    ],
    description:
      "Buildable medium-to-full coverage with a satin-matte finish. 30-shade range.",
    details:
      "Infused with hyaluronic acid and niacinamide, this foundation blurs imperfections while caring for skin. SPF 15. Transfer-resistant for up to 24 hours. Available in 30 shades catering to all skin tones from porcelain to deep ebony.",
    tags: ["foundation", "full coverage", "SPF", "matte", "long-wearing"],
    inStock: true,
    featured: true,
    badge: null,
    shade: "Shade 30 — Warm Caramel",
  },
  {
    id: "obsidian-mascara",
    name: "Obsidian Lash Mascara",
    brand: "Atelier Visage",
    category: "cosmetics",
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1631214499049-5c5fb6c45a71?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1631214499049-5c5fb6c45a71?w=600&q=80",
    ],
    description:
      "Volumising & lengthening mascara. Jet-black formula. Smudge-proof.",
    details:
      "The hourglass brush grips every lash from root to tip, building dramatic volume without clumping. Enriched with castor oil and panthenol to strengthen lashes over time. Ophthalmologist tested. Removes easily with warm water.",
    tags: ["mascara", "volumising", "lengthening", "smudge-proof", "black"],
    inStock: true,
    featured: false,
    badge: "Bestseller",
  },
  {
    id: "glow-palette",
    name: "Soleil Glow Palette",
    brand: "Lumière Studio",
    category: "cosmetics",
    price: 21000,
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
    ],
    description:
      "8-shade highlighter & bronzer palette. Buildable from subtle glow to blinding.",
    details:
      "Eight finely milled shades ranging from sheer peach and bronze to intense gold and champagne. Micro-pearl pigments catch the light at every angle. Suitable for all skin tones. No fallout. Mirror-compact included.",
    tags: ["highlighter", "bronzer", "palette", "glow", "glam"],
    inStock: true,
    featured: true,
    badge: "Limited",
  },

  // ─── SKINCARE ──────────────────────────────────────────────
  {
    id: "rose-serum",
    name: "Rose Gold Serum",
    brand: "Botaniq",
    category: "skincare",
    price: 24000,
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
    images: [
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
    ],
    description:
      "Lightweight brightening serum with rosehip, niacinamide & 24k gold.",
    details:
      "This potent serum fades dark spots and evens skin tone in 4 weeks. 24k gold particles and cold-pressed rosehip oil provide antioxidant protection. Suitable for all skin types including sensitive. Apply morning and night after cleansing.",
    tags: [
      "serum",
      "brightening",
      "anti-aging",
      "rosehip",
      "gold",
      "niacinamide",
    ],
    inStock: true,
    featured: false,
    badge: "New",
  },
];

// ─── HELPER FUNCTIONS (do not edit unless you know JS) ────────
export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category) {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured && p.inStock);
}

export function formatPrice(price) {
  return `${CURRENCY_SYMBOL}${price.toLocaleString()}`;
}
