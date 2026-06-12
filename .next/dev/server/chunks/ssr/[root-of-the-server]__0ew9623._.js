module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/Downloads/glamstore/glamstore/lib/cart-store.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "useCartStore",
    ()=>useCartStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$zustand$2f$esm$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/zustand/esm/index.mjs [app-ssr] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/zustand/esm/middleware.mjs [app-ssr] (ecmascript)");
'use client';
;
;
const useCartStore = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$zustand$2f$esm$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$locals$3e$__["create"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$zustand$2f$esm$2f$middleware$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["persist"])((set, get)=>({
        items: [],
        addItem: (product, qty = 1)=>{
            const { items } = get();
            const existing = items.find((i)=>i.id === product.id);
            if (existing) {
                set({
                    items: items.map((i)=>i.id === product.id ? {
                            ...i,
                            quantity: i.quantity + qty
                        } : i)
                });
            } else {
                set({
                    items: [
                        ...items,
                        {
                            ...product,
                            quantity: qty
                        }
                    ]
                });
            }
        },
        removeItem: (id)=>{
            set({
                items: get().items.filter((i)=>i.id !== id)
            });
        },
        updateQty: (id, qty)=>{
            if (qty < 1) return get().removeItem(id);
            set({
                items: get().items.map((i)=>i.id === id ? {
                        ...i,
                        quantity: qty
                    } : i)
            });
        },
        clearCart: ()=>set({
                items: []
            }),
        get total () {
            return get().items.reduce((sum, i)=>sum + i.price * i.quantity, 0);
        },
        get itemCount () {
            return get().items.reduce((sum, i)=>sum + i.quantity, 0);
        }
    }), {
    name: 'glamstore-cart'
}));
}),
"[project]/Downloads/glamstore/glamstore/data/products.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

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
 */ __turbopack_context__.s([
    "CATEGORIES",
    ()=>CATEGORIES,
    "CURRENCY_CODE",
    ()=>CURRENCY_CODE,
    "CURRENCY_SYMBOL",
    ()=>CURRENCY_SYMBOL,
    "formatPrice",
    ()=>formatPrice,
    "getFeaturedProducts",
    ()=>getFeaturedProducts,
    "getProductById",
    ()=>getProductById,
    "getProductsByCategory",
    ()=>getProductsByCategory,
    "products",
    ()=>products
]);
const CURRENCY_SYMBOL = process.env.NEXT_PUBLIC_CURRENCY_SYMBOL || "₦";
const CURRENCY_CODE = ("TURBOPACK compile-time value", "NGN") || "NGN";
const CATEGORIES = [
    {
        id: "all",
        label: "All Products"
    },
    {
        id: "perfume",
        label: "Perfumes"
    },
    {
        id: "lipgloss",
        label: "Lip Gloss"
    },
    {
        id: "glasses",
        label: "Eyewear"
    },
    {
        id: "cosmetics",
        label: "Cosmetics"
    },
    {
        id: "skincare",
        label: "Skincare"
    }
];
const products = [
    // ─── PERFUMES ──────────────────────────────────────────────
    {
        id: "velour-noir",
        name: "Velour Noir",
        brand: "Maison de Luxe",
        category: "perfume",
        price: 45000,
        image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",
            "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80"
        ],
        description: "A dark, sultry blend of oud, black rose, and amber that commands every room.",
        details: "Inspired by midnight in Marrakech, Velour Noir opens with bergamot and black pepper, then unfolds into a heart of Bulgarian rose, jasmine, and precious oud. The dry-down is a warm embrace of amber, sandalwood, and musk. Long-lasting — 8–12 hours wear.",
        tags: [
            "oud",
            "dark",
            "floral",
            "oriental",
            "luxury"
        ],
        inStock: true,
        featured: true,
        badge: "Bestseller",
        volume: "100ml"
    },
    {
        id: "blush-elixir",
        name: "Blush Elixir",
        brand: "Parfums Rose",
        category: "perfume",
        price: 32000,
        image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80"
        ],
        description: "A feminine floral bouquet of peony, white musk, and vanilla.",
        details: "Fresh and romantic. Top notes of pink peony and raspberry open into a floral heart of jasmine and tuberose, settling into a soft base of white musk, vanilla, and cedarwood. Perfect for everyday wear.",
        tags: [
            "floral",
            "fresh",
            "feminine",
            "vanilla"
        ],
        inStock: true,
        featured: true,
        badge: "New",
        volume: "50ml"
    },
    {
        id: "golden-oud",
        name: "Golden Oud",
        brand: "Arabian Essence",
        category: "perfume",
        price: 67000,
        image: "https://images.unsplash.com/photo-1583467875263-d9e42e1a3765?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1583467875263-d9e42e1a3765?w=600&q=80"
        ],
        description: "Premium aged oud with saffron, rose, and patchouli. An heirloom scent.",
        details: "Crafted from the finest aged oud sourced from Southeast Asia. Saffron and rose petals add a golden warmth, while patchouli and vetiver anchor this majestic fragrance. A statement for those who understand true luxury.",
        tags: [
            "oud",
            "saffron",
            "luxury",
            "oriental",
            "unisex"
        ],
        inStock: true,
        featured: false,
        badge: "Limited",
        volume: "75ml"
    },
    // ─── LIP GLOSS ─────────────────────────────────────────────
    {
        id: "velvet-kiss-nude",
        name: "Velvet Kiss — Nude",
        brand: "Glow Lab",
        category: "lipgloss",
        price: 8500,
        image: "https://images.unsplash.com/photo-1586495777744-4e6232bf2864?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1586495777744-4e6232bf2864?w=600&q=80"
        ],
        description: "Non-sticky, high-shine gloss with a plumping formula. Nude Latte shade.",
        details: "Infused with hyaluronic acid and vitamin E, this gloss hydrates while giving a full-bodied glossy finish. Long-lasting 6-hour wear. Non-sticky texture. Cruelty-free and vegan.",
        tags: [
            "nude",
            "glossy",
            "plumping",
            "vegan"
        ],
        inStock: true,
        featured: true,
        badge: "Bestseller",
        shade: "Nude Latte"
    },
    {
        id: "velvet-kiss-berry",
        name: "Velvet Kiss — Berry",
        brand: "Glow Lab",
        category: "lipgloss",
        price: 8500,
        image: "https://images.unsplash.com/photo-1512207521280-a40ab4bef2b6?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1512207521280-a40ab4bef2b6?w=600&q=80"
        ],
        description: "Plush berry gloss with a juicy finish. Bold yet wearable.",
        details: "The same plumping formula as Nude, now in a statement berry shade. Perfect for evenings out or whenever you want a pop of colour. Infused with peptides for a natural plumping effect.",
        tags: [
            "berry",
            "bold",
            "glossy",
            "plumping"
        ],
        inStock: true,
        featured: false,
        badge: "New",
        shade: "Berry Rush"
    },
    // ─── EYEWEAR ───────────────────────────────────────────────
    {
        id: "onyx-cat-eye",
        name: "Onyx Cat-Eye",
        brand: "Vue Couture",
        category: "glasses",
        price: 28000,
        image: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=600&q=80"
        ],
        description: "Dramatic cat-eye frames in matte black acetate. UV400 polarised lenses.",
        details: "Handcrafted from premium Italian acetate with spring-hinge temples for all-day comfort. UV400 polarised CR-39 lenses protect your eyes while elevating any look. Unisex fit.",
        tags: [
            "sunglasses",
            "cat-eye",
            "black",
            "UV400",
            "polarised"
        ],
        inStock: true,
        featured: true,
        badge: "New"
    },
    {
        id: "gold-rimless",
        name: "Aurore Rimless",
        brand: "Vue Couture",
        category: "glasses",
        price: 34000,
        image: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80"
        ],
        description: "Barely-there rimless frames with gold temples. Effortless elegance.",
        details: "Ultra-lightweight titanium temples finished in 18k gold PVD coating. Rimless design with anti-reflective, anti-scratch lenses. Pairs beautifully with any outfit from boardroom to brunch.",
        tags: [
            "rimless",
            "gold",
            "minimalist",
            "elegant",
            "titanium"
        ],
        inStock: true,
        featured: false,
        badge: "Bestseller"
    },
    // ─── COSMETICS ─────────────────────────────────────────────
    {
        id: "silk-foundation-30",
        name: "Silk Veil Foundation — Shade 30",
        brand: "Atelier Visage",
        category: "cosmetics",
        price: 18500,
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80"
        ],
        description: "Buildable medium-to-full coverage with a satin-matte finish. 30-shade range.",
        details: "Infused with hyaluronic acid and niacinamide, this foundation blurs imperfections while caring for skin. SPF 15. Transfer-resistant for up to 24 hours. Available in 30 shades catering to all skin tones from porcelain to deep ebony.",
        tags: [
            "foundation",
            "full coverage",
            "SPF",
            "matte",
            "long-wearing"
        ],
        inStock: true,
        featured: true,
        badge: null,
        shade: "Shade 30 — Warm Caramel"
    },
    {
        id: "obsidian-mascara",
        name: "Obsidian Lash Mascara",
        brand: "Atelier Visage",
        category: "cosmetics",
        price: 12000,
        image: "https://images.unsplash.com/photo-1631214499049-5c5fb6c45a71?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1631214499049-5c5fb6c45a71?w=600&q=80"
        ],
        description: "Volumising & lengthening mascara. Jet-black formula. Smudge-proof.",
        details: "The hourglass brush grips every lash from root to tip, building dramatic volume without clumping. Enriched with castor oil and panthenol to strengthen lashes over time. Ophthalmologist tested. Removes easily with warm water.",
        tags: [
            "mascara",
            "volumising",
            "lengthening",
            "smudge-proof",
            "black"
        ],
        inStock: true,
        featured: false,
        badge: "Bestseller"
    },
    {
        id: "glow-palette",
        name: "Soleil Glow Palette",
        brand: "Lumière Studio",
        category: "cosmetics",
        price: 21000,
        image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&q=80"
        ],
        description: "8-shade highlighter & bronzer palette. Buildable from subtle glow to blinding.",
        details: "Eight finely milled shades ranging from sheer peach and bronze to intense gold and champagne. Micro-pearl pigments catch the light at every angle. Suitable for all skin tones. No fallout. Mirror-compact included.",
        tags: [
            "highlighter",
            "bronzer",
            "palette",
            "glow",
            "glam"
        ],
        inStock: true,
        featured: true,
        badge: "Limited"
    },
    // ─── SKINCARE ──────────────────────────────────────────────
    {
        id: "rose-serum",
        name: "Rose Gold Serum",
        brand: "Botaniq",
        category: "skincare",
        price: 24000,
        image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80",
        images: [
            "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80"
        ],
        description: "Lightweight brightening serum with rosehip, niacinamide & 24k gold.",
        details: "This potent serum fades dark spots and evens skin tone in 4 weeks. 24k gold particles and cold-pressed rosehip oil provide antioxidant protection. Suitable for all skin types including sensitive. Apply morning and night after cleansing.",
        tags: [
            "serum",
            "brightening",
            "anti-aging",
            "rosehip",
            "gold",
            "niacinamide"
        ],
        inStock: true,
        featured: false,
        badge: "New"
    }
];
function getProductById(id) {
    return products.find((p)=>p.id === id);
}
function getProductsByCategory(category) {
    if (category === "all") return products;
    return products.filter((p)=>p.category === category);
}
function getFeaturedProducts() {
    return products.filter((p)=>p.featured && p.inStock);
}
function formatPrice(price) {
    return `${CURRENCY_SYMBOL}${price.toLocaleString()}`;
}
}),
"[project]/Downloads/glamstore/glamstore/components/CartDrawer.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CartDrawer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
/* eslint-disable react/prop-types */ var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$lib$2f$cart$2d$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/lib/cart-store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/minus.js [app-ssr] (ecmascript) <export default as Minus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/plus.js [app-ssr] (ecmascript) <export default as Plus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/trash-2.js [app-ssr] (ecmascript) <export default as Trash2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/image.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$data$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/data/products.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/react-hot-toast/dist/index.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function CartDrawer({ open, onClose }) {
    const { items, removeItem, updateQty, clearCart } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$lib$2f$cart$2d$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])();
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [emailError, setEmailError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const total = items.reduce((s, i)=>s + i.price * i.quantity, 0);
    const count = items.reduce((s, i)=>s + i.quantity, 0);
    const itemLabel = count === 1 ? "item" : "items";
    const validateEmail = (value)=>{
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value);
    };
    const handleCheckout = async ()=>{
        if (!items.length) return;
        if (!validateEmail(email)) {
            setEmailError("Please enter a valid email address.");
            return;
        }
        setLoading(true);
        try {
            const res = await fetch("/api/checkout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    items,
                    customerEmail: email
                })
            });
            const data = await res.json();
            if (data.url) {
                clearCart();
                globalThis.location.href = data.url;
            } else {
                __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].error(data.error || "Checkout failed");
            }
        } catch (err) {
            console.error("Cart drawer checkout error:", err);
            __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$react$2d$hot$2d$toast$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].error("Something went wrong. Please try again.");
        } finally{
            setLoading(false);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: onClose,
                "aria-label": "Close cart drawer",
                className: "fixed inset-0 bg-rose/10 backdrop-blur-sm z-50 animate-fade-in"
            }, void 0, false, {
                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                lineNumber: 58,
                columnNumber: 9
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("dialog", {
                open: true,
                className: "fixed right-0 top-0 h-full w-full max-w-md bg-obsidian z-50 flex flex-col shadow-2xl",
                "aria-modal": "true",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-center justify-between px-6 py-5 border-b border-white/8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "font-display text-xl font-light tracking-wide",
                                        children: "Your Bag"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 76,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-mist text-xs mt-0.5 uppercase tracking-[0.12em]",
                                        children: [
                                            count,
                                            " ",
                                            itemLabel
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: onClose,
                                "aria-label": "Close cart drawer",
                                className: "text-mist hover:text-gold transition-colors p-1",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    size: 20
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                    lineNumber: 88,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                lineNumber: 83,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                        lineNumber: 74,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-1 overflow-y-auto px-6 py-4 space-y-4",
                        children: items.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-full flex flex-col items-center justify-center py-24 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                    size: 40,
                                    strokeWidth: 1,
                                    className: "text-charcoal mb-4"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                    lineNumber: 96,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "font-display text-2xl font-light text-mist/60 mb-2",
                                    children: "Your bag is empty"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                    lineNumber: 101,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-xs text-mist/40 uppercase tracking-wider",
                                    children: "Discover our collection"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                    lineNumber: 104,
                                    columnNumber: 17
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onClose,
                                    className: "btn-outline mt-6 text-xs px-6",
                                    children: "Start Shopping"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                    lineNumber: 107,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                            lineNumber: 95,
                            columnNumber: 15
                        }, this) : items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex gap-4 py-4 border-b border-white/5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative w-20 h-24 flex-shrink-0 overflow-hidden rounded-sm bg-ink",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$image$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            src: item.image,
                                            alt: item.name,
                                            fill: true,
                                            className: "object-cover",
                                            sizes: "80px"
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                            lineNumber: 121,
                                            columnNumber: 21
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 120,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 min-w-0",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-gold/70 uppercase tracking-wider mb-0.5",
                                                children: item.brand
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                lineNumber: 130,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm font-medium text-cream leading-snug mb-1 truncate",
                                                children: item.name
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                lineNumber: 133,
                                                columnNumber: 21
                                            }, this),
                                            item.shade && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-mist/60 mb-2",
                                                children: item.shade
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                lineNumber: 137,
                                                columnNumber: 23
                                            }, this),
                                            item.volume && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-mist/60 mb-2",
                                                children: item.volume
                                            }, void 0, false, {
                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                lineNumber: 140,
                                                columnNumber: 23
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center justify-between mt-auto",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-2",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>updateQty(item.id, item.quantity - 1),
                                                                className: "w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-mist hover:border-gold hover:text-gold transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$minus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Minus$3e$__["Minus"], {
                                                                    size: 10
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                    lineNumber: 149,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                lineNumber: 145,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-sm w-4 text-center",
                                                                children: item.quantity
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                lineNumber: 151,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>updateQty(item.id, item.quantity + 1),
                                                                className: "w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-mist hover:border-gold hover:text-gold transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$plus$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Plus$3e$__["Plus"], {
                                                                    size: 10
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                    lineNumber: 158,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                lineNumber: 154,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                        lineNumber: 144,
                                                        columnNumber: 23
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex items-center gap-3",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-sm font-medium text-gold",
                                                                children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$data$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(item.price * item.quantity)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                lineNumber: 162,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                onClick: ()=>removeItem(item.id),
                                                                className: "text-mist/40 hover:text-rose-deep transition-colors",
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trash$2d$2$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trash2$3e$__["Trash2"], {
                                                                    size: 14
                                                                }, void 0, false, {
                                                                    fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                    lineNumber: 169,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                                lineNumber: 165,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                        lineNumber: 161,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                                lineNumber: 142,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 129,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, item.id, true, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                lineNumber: 116,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                        lineNumber: 93,
                        columnNumber: 11
                    }, this),
                    items.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-6 py-5 border-t border-white/8 space-y-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "drawer-email",
                                        className: "block text-xs uppercase tracking-[0.12em] text-mist/60",
                                        children: "Email for order confirmation"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 183,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        id: "drawer-email",
                                        type: "email",
                                        value: email,
                                        onChange: (event)=>{
                                            setEmail(event.target.value);
                                            setEmailError("");
                                        },
                                        className: "w-full rounded border border-white/10 bg-ink/80 px-3 py-3 text-sm text-cream outline-none transition focus:border-gold",
                                        placeholder: "you@example.com",
                                        "aria-invalid": Boolean(emailError)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 189,
                                        columnNumber: 17
                                    }, this),
                                    emailError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-[11px] text-rose-deep",
                                        children: emailError
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 202,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                lineNumber: 182,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex justify-between items-center",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-xs uppercase tracking-[0.15em] text-mist",
                                        children: "Total"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 206,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-display text-2xl shimmer-text",
                                        children: (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$data$2f$products$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["formatPrice"])(total)
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 209,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                lineNumber: 205,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-[11px] text-mist/50 text-center",
                                children: "Shipping calculated at checkout"
                            }, void 0, false, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                lineNumber: 213,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                onClick: handleCheckout,
                                disabled: loading,
                                className: "btn-gold w-full flex items-center justify-center gap-2 relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: loading ? "Redirecting..." : "Checkout"
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 221,
                                        columnNumber: 17
                                    }, this),
                                    !loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                        size: 14
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                        lineNumber: 222,
                                        columnNumber: 30
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                                lineNumber: 216,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                        lineNumber: 181,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/Downloads/glamstore/glamstore/components/CartDrawer.js",
                lineNumber: 68,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/Downloads/glamstore/glamstore/context/ThemeContext.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "THEMES",
    ()=>THEMES,
    "ThemeProvider",
    ()=>ThemeProvider,
    "useMounted",
    ()=>useMounted,
    "useTheme",
    ()=>useTheme
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
/* eslint-disable react/prop-types */ "use client";
;
;
const ThemeContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])();
const THEMES = {
    light: {
        name: "Light",
        primary: "#F6EEE6",
        secondary: "#342A24",
        accent: "#D8A8B0",
        accentLight: "#F4E3E4",
        accentDark: "#B88A92",
        textPrimary: "#342A24",
        textSecondary: "#8D7B72",
        border: "#E7D9CE",
        bg: "#F6EEE6",
        bgAlt: "#FAF6F0"
    },
    dark: {
        name: "Dark",
        primary: "#1A1614",
        secondary: "#F6EEE6",
        accent: "#D8A8B0",
        accentLight: "#F4E3E4",
        accentDark: "#B88A92",
        textPrimary: "#F6EEE6",
        textSecondary: "#C4B5A0",
        border: "#3D3530",
        bg: "#1A1614",
        bgAlt: "#0F0D0B"
    },
    beige: {
        name: "Beige",
        primary: "#E8DCC8",
        secondary: "#5A4A3A",
        accent: "#A67C52",
        accentLight: "#C9A877",
        accentDark: "#8B5E3C",
        textPrimary: "#5A4A3A",
        textSecondary: "#9A8A7A",
        border: "#D4C4B0",
        bg: "#E8DCC8",
        bgAlt: "#F2E6D8"
    },
    grey: {
        name: "Grey",
        primary: "#E5E5E5",
        secondary: "#3A3A3A",
        accent: "#9C7C9C",
        accentLight: "#C4A8C4",
        accentDark: "#7A5C7A",
        textPrimary: "#2A2A2A",
        textSecondary: "#777777",
        border: "#CCCCCC",
        bg: "#E5E5E5",
        bgAlt: "#F0F0F0"
    },
    rose: {
        name: "Rose",
        primary: "#F8EBE7",
        secondary: "#6B3A3A",
        accent: "#E89B9B",
        accentLight: "#F4BFBF",
        accentDark: "#D47878",
        textPrimary: "#5A2A2A",
        textSecondary: "#A66868",
        border: "#E8CACA",
        bg: "#F8EBE7",
        bgAlt: "#FCF5F3"
    },
    midnight: {
        name: "Midnight",
        primary: "#0D0B0A",
        secondary: "#E8E8E8",
        accent: "#6B8DD6",
        accentLight: "#8BA8E8",
        accentDark: "#4A6CB8",
        textPrimary: "#F5F5F5",
        textSecondary: "#B0B0B0",
        border: "#2A2A2A",
        bg: "#0D0B0A",
        bgAlt: "#1A1918"
    }
};
function ThemeProvider({ children }) {
    const [theme, setTheme] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("dark");
    const [mounted, setMounted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const setThemeAttribute = (themeName)=>{
        const htmlElement = document.documentElement;
        const bodyElement = document.body;
        htmlElement.setAttribute("toggle-theme", themeName);
        bodyElement.setAttribute("toggle-theme", themeName);
    };
    const applyTheme = (themeName)=>{
        const themeColors = THEMES[themeName];
        const root = document.documentElement;
        Object.entries(themeColors).forEach(([key, value])=>{
            root.style.setProperty(`--color-${key}`, value);
        });
        root.style.setProperty("--theme-name", themeName);
        setThemeAttribute(themeName);
        const event = new Event("themeChange");
        globalThis.dispatchEvent(event);
    };
    const getSystemTheme = ()=>globalThis.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const savedTheme = localStorage.getItem("glamstore-theme");
        const initialTheme = savedTheme ?? getSystemTheme();
        setTheme(initialTheme);
        applyTheme(initialTheme);
        setMounted(true);
        const handleStorage = (event)=>{
            if (event.key === "glamstore-theme" && event.newValue) {
                setTheme(event.newValue);
                applyTheme(event.newValue);
            }
        };
        globalThis.addEventListener("storage", handleStorage);
        return ()=>globalThis.removeEventListener("storage", handleStorage);
    }, []);
    const switchTheme = (newTheme)=>{
        setTheme(newTheme);
        localStorage.setItem("glamstore-theme", newTheme);
        applyTheme(newTheme);
    };
    // ✅ Always wrap in Provider so useTheme() works on first render too.
    // `mounted` only controls whether CSS vars have been applied yet.
    const contextValue = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>({
            theme,
            switchTheme,
            themes: Object.keys(THEMES),
            THEMES,
            mounted
        }), [
        theme,
        mounted
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ThemeContext.Provider, {
        value: contextValue,
        children: children
    }, void 0, false, {
        fileName: "[project]/Downloads/glamstore/glamstore/context/ThemeContext.js",
        lineNumber: 159,
        columnNumber: 5
    }, this);
}
function useTheme() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within ThemeProvider");
    }
    return context;
}
function useMounted() {
    const context = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(ThemeContext);
    if (!context) {
        throw new Error("useMounted must be used within ThemeProvider");
    }
    return context.mounted;
}
}),
"[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ThemeSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$context$2f$ThemeContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/context/ThemeContext.js [app-ssr] (ecmascript)");
"use client";
;
;
;
function ThemeSwitcher() {
    const { theme, switchTheme } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$context$2f$ThemeContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useTheme"])();
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const themeNames = Object.keys(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$context$2f$ThemeContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["THEMES"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: ()=>setIsOpen(!isOpen),
                className: "group relative px-3 py-2 rounded-lg transition-all duration-300",
                style: {
                    backgroundColor: "var(--color-accent)",
                    color: "var(--color-primary)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center gap-2",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                            className: "w-4 h-4",
                            fill: "currentColor",
                            viewBox: "0 0 24 24",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                    cx: "12",
                                    cy: "12",
                                    r: "5",
                                    opacity: "0.7"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                                    lineNumber: 24,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: "M12 1v6m0 6v6M4.22 4.22l4.24 4.24m3.08 3.08l4.24 4.24M1 12h6m6 0h6m-16.78 7.78l4.24-4.24m3.08-3.08l4.24-4.24"
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                                    lineNumber: 25,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                            lineNumber: 23,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: "text-xs font-medium uppercase tracking-wider hidden sm:inline",
                            children: theme.charAt(0).toUpperCase() + theme.slice(1)
                        }, void 0, false, {
                            fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                    lineNumber: 22,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute right-0 mt-2 rounded-lg shadow-2xl z-50 border",
                style: {
                    backgroundColor: "var(--color-primary)",
                    borderColor: "var(--color-border)"
                },
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "p-2 grid grid-cols-2 gap-1 min-w-max",
                    children: themeNames.map((themeName)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                switchTheme(themeName);
                                setIsOpen(false);
                            },
                            className: `px-4 py-2 rounded-md text-xs font-medium uppercase tracking-wider transition-all duration-200 ${theme === themeName ? "ring-2" : ""}`,
                            style: {
                                backgroundColor: theme === themeName ? "var(--color-accent)" : "transparent",
                                color: theme === themeName ? "var(--color-primary)" : "var(--color-textPrimary)",
                                borderColor: "var(--color-accent)",
                                ringColor: "var(--color-accent)"
                            },
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$context$2f$ThemeContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["THEMES"][themeName].name
                        }, themeName, false, {
                            fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                            lineNumber: 43,
                            columnNumber: 15
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                    lineNumber: 41,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
                lineNumber: 34,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),
"[project]/Downloads/glamstore/glamstore/components/Navbar.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Navbar
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$lib$2f$cart$2d$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/lib/cart-store.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$components$2f$CartDrawer$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/components/CartDrawer.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$components$2f$ThemeSwitcher$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/components/ThemeSwitcher.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/shopping-bag.js [app-ssr] (ecmascript) <export default as ShoppingBag>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
"use client";
;
;
;
;
;
;
;
function Navbar() {
    const [scrolled, setScrolled] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [cartOpen, setCartOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [mobileOpen, setMobileOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const itemCount = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$lib$2f$cart$2d$store$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCartStore"])((s)=>s.items.reduce((a, i)=>a + i.quantity, 0));
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const onScroll = ()=>setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return ()=>window.removeEventListener("scroll", onScroll);
    }, []);
    const navLinks = [
        {
            href: "/#products",
            label: "Shop"
        },
        {
            href: "/products",
            label: "All Products"
        },
        {
            href: "/#about",
            label: "About"
        }
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
            className: `fixed top-0 left-0 right-0 z-50 transition-all duration-500 animate-header-enter ${scrolled ? "backdrop-blur-xl border-b py-3" : "bg-transparent py-5"}`,
            style: {
                backgroundColor: scrolled ? "var(--color-bg)" : "transparent",
                borderColor: scrolled ? "var(--color-border)" : "transparent"
            },
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "max-w-7xl mx-auto px-6 flex items-center justify-between",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                            href: "/",
                            className: "font-display text-2xl tracking-[0.06em] font-light hover:animate-text-glow transition-all duration-300",
                            style: {
                                color: "var(--color-accent)",
                                textShadow: "0 0 20px rgba(255, 215, 0, 0.3)"
                            },
                            children: "DAEMA'S ESSENCE"
                        }, void 0, false, {
                            fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                            className: "hidden md:flex items-center gap-10",
                            children: navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: link.href,
                                    className: "text-xs uppercase tracking-[0.18em] transition-colors duration-200",
                                    style: {
                                        color: "var(--color-textSecondary)"
                                    },
                                    children: link.label
                                }, link.href, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                    lineNumber: 56,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex items-center gap-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$components$2f$ThemeSwitcher$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                    lineNumber: 69,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setCartOpen(true),
                                    style: {
                                        color: "var(--color-textSecondary)"
                                    },
                                    className: "relative p-1 text-cream hover:text-gold transition-colors",
                                    "aria-label": "Open cart",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$shopping$2d$bag$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ShoppingBag$3e$__["ShoppingBag"], {
                                            size: 20,
                                            strokeWidth: 1.5
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                            lineNumber: 76,
                                            columnNumber: 15
                                        }, this),
                                        itemCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "absolute -top-1.5 -right-1.5 w-4.5 h-4.5 min-w-[18px] h-[18px] text-[9px] flex items-center justify-center rounded-full font-medium animate-scale-in",
                                            style: {
                                                backgroundColor: "var(--color-accent)",
                                                color: "var(--color-primary)"
                                            },
                                            children: itemCount
                                        }, void 0, false, {
                                            fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                            lineNumber: 78,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                    lineNumber: 70,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setMobileOpen(!mobileOpen),
                                    className: "md:hidden transition-colors",
                                    style: {
                                        color: "var(--color-textSecondary)"
                                    },
                                    children: mobileOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                        lineNumber: 96,
                                        columnNumber: 29
                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                        size: 20
                                    }, void 0, false, {
                                        fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                        lineNumber: 96,
                                        columnNumber: 47
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                    lineNumber: 91,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                            lineNumber: 68,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                    lineNumber: 40,
                    columnNumber: 9
                }, this),
                mobileOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "md:hidden animate-menu-open",
                    style: {
                        backgroundColor: "var(--color-bgAlt)",
                        borderTop: "1px solid var(--color-border)"
                    },
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "px-6 py-6 flex flex-col gap-5",
                        children: navLinks.map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                href: link.href,
                                onClick: ()=>setMobileOpen(false),
                                className: "text-sm uppercase tracking-[0.18em] transition-colors",
                                style: {
                                    color: "var(--color-textSecondary)"
                                },
                                children: link.label
                            }, link.href, false, {
                                fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                                lineNumber: 112,
                                columnNumber: 17
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                        lineNumber: 110,
                        columnNumber: 13
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
                    lineNumber: 103,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/Downloads/glamstore/glamstore/components/Navbar.js",
            lineNumber: 31,
            columnNumber: 7
        }, this)
    }, void 0, false);
}
}),
"[project]/Downloads/glamstore/glamstore/components/CustomCursor.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CustomCursor
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
"use client";
;
;
function CustomCursor() {
    const dotRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const outlineRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const pos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    const outlinePos = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])({
        x: 0,
        y: 0
    });
    const raf = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const isMobile = window.matchMedia("(pointer: coarse)").matches;
        if (isMobile) return;
        let lastMouseTime = 0;
        const moveDot = (e)=>{
            const now = Date.now();
            if (now - lastMouseTime < 8) return; // Throttle to ~120fps max
            lastMouseTime = now;
            pos.current = {
                x: e.clientX,
                y: e.clientY
            };
            if (dotRef.current) {
                dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
            }
        };
        const animateOutline = ()=>{
            outlinePos.current.x += (pos.current.x - outlinePos.current.x) * 0.13;
            outlinePos.current.y += (pos.current.y - outlinePos.current.y) * 0.13;
            if (outlineRef.current) {
                outlineRef.current.style.transform = `translate(${outlinePos.current.x}px, ${outlinePos.current.y}px) translate(-50%, -50%)`;
            }
            raf.current = requestAnimationFrame(animateOutline);
        };
        // Use event delegation (pointerover/pointerout) to avoid adding listeners
        // to every single anchor/button and to prevent leaked listeners.
        const onPointerOver = (e)=>{
            const el = e.target.closest && e.target.closest("a, button, [data-cursor]");
            if (el) outlineRef.current?.classList.add("hovering");
        };
        const onPointerOut = (e)=>{
            const el = e.target.closest && e.target.closest("a, button, [data-cursor]");
            if (el) outlineRef.current?.classList.remove("hovering");
        };
        window.addEventListener("mousemove", moveDot);
        document.addEventListener("pointerover", onPointerOver);
        document.addEventListener("pointerout", onPointerOut);
        raf.current = requestAnimationFrame(animateOutline);
        return ()=>{
            window.removeEventListener("mousemove", moveDot);
            document.removeEventListener("pointerover", onPointerOver);
            document.removeEventListener("pointerout", onPointerOut);
            cancelAnimationFrame(raf.current);
        };
    }, []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: dotRef,
                className: "cursor-dot"
            }, void 0, false, {
                fileName: "[project]/Downloads/glamstore/glamstore/components/CustomCursor.js",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                ref: outlineRef,
                className: "cursor-outline"
            }, void 0, false, {
                fileName: "[project]/Downloads/glamstore/glamstore/components/CustomCursor.js",
                lineNumber: 65,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
"[project]/Downloads/glamstore/glamstore/components/ThemeWrapper.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ThemeWrapper
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$context$2f$ThemeContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/context/ThemeContext.js [app-ssr] (ecmascript)");
"use client";
;
;
function ThemeWrapper({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$context$2f$ThemeContext$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ThemeProvider"], {
        children: children
    }, void 0, false, {
        fileName: "[project]/Downloads/glamstore/glamstore/components/ThemeWrapper.js",
        lineNumber: 6,
        columnNumber: 10
    }, this);
}
}),
"[project]/Downloads/glamstore/glamstore/components/ScrollToTop.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>ScrollToTop
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__ = __turbopack_context__.i("[project]/Downloads/glamstore/glamstore/node_modules/lucide-react/dist/esm/icons/arrow-up.js [app-ssr] (ecmascript) <export default as ArrowUp>");
"use client";
;
;
;
function ScrollToTop() {
    const [isVisible, setIsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const debounceRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const toggleVisibility = ()=>{
        setIsVisible(window.scrollY > 300);
    };
    const scrollToTop = ()=>{
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleScroll = ()=>{
            if (debounceRef.current) {
                clearTimeout(debounceRef.current);
            }
            debounceRef.current = setTimeout(()=>{
                toggleVisibility();
            }, 50);
        };
        window.addEventListener("scroll", handleScroll, {
            passive: true
        });
        return ()=>{
            window.removeEventListener("scroll", handleScroll);
            if (debounceRef.current) clearTimeout(debounceRef.current);
        };
    }, []);
    return isVisible && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        onClick: scrollToTop,
        className: "fixed bottom-8 right-8 z-40 p-3 rounded-full shadow-lg backdrop-blur-md border transition-all hover:scale-110 active:scale-95",
        style: {
            backgroundColor: "var(--color-accent)",
            color: "var(--color-primary)",
            borderColor: "var(--color-accent)"
        },
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Downloads$2f$glamstore$2f$glamstore$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$up$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowUp$3e$__["ArrowUp"], {
            size: 20,
            strokeWidth: 2.5
        }, void 0, false, {
            fileName: "[project]/Downloads/glamstore/glamstore/components/ScrollToTop.js",
            lineNumber: 49,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/Downloads/glamstore/glamstore/components/ScrollToTop.js",
        lineNumber: 40,
        columnNumber: 7
    }, this);
}
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ew9623._.js.map