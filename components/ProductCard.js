"use client";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Eye } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";
import { formatPrice } from "@/data/products";
import toast from "react-hot-toast";
import clsx from "clsx";

const badgeClass = {
  Bestseller: "badge badge-bestseller",
  New: "badge badge-new",
  Limited: "badge badge-limited",
  Sale: "badge badge-sale",
};

export default function ProductCard({ product, index = 0 }) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock) return;
    addItem(product);
    toast.success(`${product.name} added to bag`, {
      icon: "✦",
    });
  };

  const discountedPrice = product.discount
    ? product.price * (1 - product.discount / 100)
    : null;

  return (
    <div
    >
      <Link
        href={`/products/${product.id}`}
        className="group block product-card-glow"
      >
        {/* Image */}
        <div
          className="relative aspect-[3/4] overflow-hidden rounded-sm mb-4"
          style={{ backgroundColor: "var(--color-border)" }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />

          {/* Overlay on hover */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              backgroundImage: `linear-gradient(to top, var(--color-primary), transparent)`,
              opacity: "0.8",
            }}
          />

          {/* Actions */}
          <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out flex gap-2">
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className={clsx(
                "flex-1 flex items-center justify-center gap-2 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-200",
                product.inStock
                  ? "hover:opacity-90"
                  : "cursor-not-allowed opacity-60",
              )}
              style={{
                backgroundColor: product.inStock
                  ? "var(--color-accent)"
                  : "var(--color-border)",
                color: product.inStock
                  ? "var(--color-primary)"
                  : "var(--color-textSecondary)",
              }}
            >
              <ShoppingBag size={13} />
              {product.inStock ? "Add to Bag" : "Sold Out"}
            </button>
            <button
              className="w-11 h-11 flex items-center justify-center transition-colors"
              style={{
                borderColor: "var(--color-accent)",
                color: "var(--color-accent)",
                border: "1px solid var(--color-accent)",
              }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <Eye size={14} />
            </button>
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1">
            {product.badge && (
              <span className={badgeClass[product.badge] || "badge badge-new"}>
                {product.badge}
              </span>
            )}
            {!product.inStock && (
              <span
                className="badge"
                style={{
                  backgroundColor: "var(--color-bgAlt)",
                  color: "var(--color-textSecondary)",
                  border: "1px solid var(--color-border)",
                }}
              >
                Sold Out
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="px-0.5">
          <p
            className="text-[11px] uppercase tracking-[0.18em] mb-1"
            style={{ color: "var(--color-accent)" }}
          >
            {product.brand}
          </p>
          <h3
            className="font-display text-lg font-light leading-snug mb-2 transition-colors duration-200"
            style={{ color: "var(--color-secondary)" }}
          >
            {product.name}
          </h3>
          <div className="flex items-center gap-3">
            <span
              className={clsx(
                "text-sm font-medium",
                discountedPrice ? "line-through opacity-60" : "",
              )}
              style={{
                color: discountedPrice
                  ? "var(--color-textSecondary)"
                  : "var(--color-accent)",
              }}
            >
              {formatPrice(product.price)}
            </span>
            {discountedPrice && (
              <span
                className="text-sm font-medium"
                style={{ color: "var(--color-accent)" }}
              >
                {formatPrice(discountedPrice)}
              </span>
            )}
          </div>
          {product.shade && (
            <p
              className="text-xs mt-1"
              style={{ color: "var(--color-textSecondary)" }}
            >
              {product.shade}
            </p>
          )}
          {product.volume && (
            <p
              className="text-xs mt-1"
              style={{ color: "var(--color-textSecondary)" }}
            >
              {product.volume}
            </p>
          )}
        </div>
      </Link>
    </div>
  );
}
