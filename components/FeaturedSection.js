"use client";
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import { getFeaturedProducts } from "@/data/products";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeaturedSection() {
  const featured = getFeaturedProducts();

  return (
    <section
      className="py-24 px-6 max-w-7xl mx-auto"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Header */}
      <div className="flex items-end justify-between mb-14">
        <div>
          <p
            className="text-[11px] uppercase tracking-[0.3em] mb-3"
            style={{ color: "var(--color-accent)" }}
          >
            Curated for You
          </p>
          <h2
            className="font-display text-[clamp(32px,5vw,56px)] font-light leading-none"
            style={{ color: "var(--color-secondary)" }}
          >
            Featured
            <span className="italic shimmer-text"> Picks</span>
          </h2>
        </div>
        <div className="hidden md:block">
          <Link
            href="#products"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] transition-colors group"
            style={{ color: "var(--color-textSecondary)" }}
          >
            View All
            <ArrowRight
              size={13}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 relative">
        {featured.slice(0, 4).map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  );
}
