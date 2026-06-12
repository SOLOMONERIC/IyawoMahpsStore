/* eslint-disable react/prop-types */
"use client";
import { getProductById, products, formatPrice } from "@/data/products";
import Image from "next/image";
import { useCartStore } from "@/lib/cart-store";
import { ShoppingBag, Check, Shield, Truck, RefreshCw } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import toast from "react-hot-toast";

const badgeClass = {
  Bestseller: "badge badge-bestseller",
  New: "badge badge-new",
  Limited: "badge badge-limited",
  Sale: "badge badge-sale",
};

// eslint-disable-next-line react/prop-types
export default function ProductPage({ params }) {
  const { id } = params;
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const product = getProductById(id);

  if (!product) {
    return (
      <div className="py-40 text-center text-mist/40">
        <p className="text-xl font-semibold">Product not found.</p>
        <p className="mt-2 text-sm">
          Please check the product link and try again.
        </p>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    toast.success(`${product.name} added to bag`, { icon: "✦" });
    setTimeout(() => setAdded(false), 2200);
  };

  const isOutOfStock = !product.inStock;
  let addButtonLabel = "Add to Bag";
  if (added) {
    addButtonLabel = "Added to Bag!";
  } else if (isOutOfStock) {
    addButtonLabel = "Out of Stock";
  }

  const addButtonClassName = `btn-gold w-full flex items-center justify-center gap-3 mb-4 ${
    isOutOfStock ? "opacity-40 cursor-not-allowed" : ""
  }`;

  const allImages = product.images?.length ? product.images : [product.image];

  return (
    <div className="pt-28 pb-24 px-6 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-mist/40 mb-12 animate-fade-in">
        <Link href="/" className="hover:text-gold transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-gold transition-colors">
          Products
        </Link>
        <span>/</span>
        <span className="text-gold/60">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        {/* Images */}
        <div className="space-y-4 animate-fade-in-delay-100">
          {/* Main image */}
          <div className="relative aspect-[4/5] overflow-hidden bg-charcoal rounded-sm">
            <Image
              src={allImages[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <div className="absolute top-4 left-4">
                <span
                  className={badgeClass[product.badge] || "badge badge-new"}
                >
                  {product.badge}
                </span>
              </div>
            )}
          </div>
          {/* Thumbnails */}
          {allImages.length > 1 && (
            <div className="flex gap-3">
              {allImages.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  onClick={() => setActiveImage(i)}
                  className={`relative w-20 aspect-square overflow-hidden rounded-sm border-2 transition-all ${
                    activeImage === i
                      ? "border-gold"
                      : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                >
                  <Image
                    src={img}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col animate-fade-in-delay-200">
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold/70 mb-2">
            {product.brand}
          </p>
          <h1 className="font-display text-[clamp(28px,4vw,48px)] font-light text-cream leading-tight mb-4">
            {product.name}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap gap-3 mb-6">
            {product.volume && (
              <span className="text-xs border border-white/10 px-3 py-1 text-mist/60 rounded-full">
                {product.volume}
              </span>
            )}
            {product.shade && (
              <span className="text-xs border border-white/10 px-3 py-1 text-mist/60 rounded-full">
                {product.shade}
              </span>
            )}
            <span
              className={`text-xs px-3 py-1 rounded-full ${product.inStock ? "bg-emerald-900/30 text-emerald-400 border border-emerald-400/20" : "bg-red-900/30 text-red-400 border border-red-400/20"}`}
            >
              {product.inStock ? "✓ In Stock" : "✗ Out of Stock"}
            </span>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="font-display text-4xl shimmer-text font-light">
              {formatPrice(product.price)}
            </span>
          </div>

          <div className="sep mb-6" />

          {/* Description */}
          <p className="text-mist/70 leading-relaxed mb-6 text-sm">
            {product.description}
          </p>
          <p className="text-mist/50 leading-relaxed mb-8 text-sm">
            {product.details}
          </p>

          {/* Add to cart */}
          <button
            onClick={handleAdd}
            disabled={!product.inStock || added}
            className={addButtonClassName}
          >
            {added ? <Check size={16} /> : <ShoppingBag size={16} />}
            <span>{addButtonLabel}</span>
          </button>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { icon: Shield, text: "Authentic Products" },
              { icon: Truck, text: "Fast Delivery" },
              { icon: RefreshCw, text: "14-Day Returns" },
            ].map(({ icon: Icon, text }) => (
              <div
                key={text}
                className="flex flex-col items-center gap-2 p-3 bg-charcoal/50 rounded-sm text-center border border-white/5"
              >
                <Icon size={16} className="text-gold/60" />
                <span className="text-[10px] uppercase tracking-[0.12em] text-mist/50">
                  {text}
                </span>
              </div>
            ))}
          </div>

          {/* Tags */}
          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-8">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-[0.15em] text-mist/30 px-2 py-1 border border-white/5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <div className="flex items-center gap-4 mb-10">
            <div className="sep" />
            <h2 className="font-display text-2xl font-light text-cream/80">
              You May Also Like
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
