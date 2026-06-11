"use client";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { products, CATEGORIES } from "@/data/products";

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      search === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase()) ||
      p.tags?.some((t) => t.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <section
      id="products"
      className="py-24 px-6 max-w-7xl mx-auto"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Heading */}
      <div className="text-center mb-14">
        <p
          className="text-[11px] uppercase tracking-[0.3em] mb-3 animate-fade-in"
          style={{ color: "var(--color-accent)" }}
        >
          The Collection
        </p>
        <h2
          className="font-display text-[clamp(36px,6vw,64px)] font-light animate-fade-up"
          style={{ color: "var(--color-secondary)" }}
        >
          Shop All Products
        </h2>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-5 mb-12">
        {/* Category pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-[11px] uppercase tracking-[0.18em] px-4 py-2 rounded-full border transition-all duration-200`}
              style={{
                borderColor:
                  activeCategory === cat.id
                    ? "var(--color-accent)"
                    : "var(--color-border)",
                backgroundColor:
                  activeCategory === cat.id
                    ? "var(--color-accentLight)"
                    : "transparent",
                color:
                  activeCategory === cat.id
                    ? "var(--color-primary)"
                    : "var(--color-textSecondary)",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="text-sm px-4 py-2.5 w-56 focus:outline-none transition-colors placeholder:text-opacity-50 rounded-sm"
            style={{
              backgroundColor: "var(--color-bgAlt)",
              borderColor: "var(--color-border)",
              color: "var(--color-textPrimary)",
              border: "1px solid var(--color-border)",
              "--placeholder-color": "var(--color-textSecondary)",
            }}
          />
        </div>
      </div>

      {/* Count */}
      <p
        className="text-xs uppercase tracking-wider mb-8"
        style={{ color: "var(--color-textSecondary)" }}
      >
        {filtered.length} product{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Grid */}
      
        {filtered.length > 0 ? (
          <div
            key={activeCategory + search}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 animate-fade-in transition-opacity duration-300"
          >
            {filtered.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center animate-fade-in">
            <p
              className="font-display text-3xl font-light mb-3"
              style={{ color: "var(--color-textSecondary)" }}
            >
              No products found
            </p>
            <p
              className="text-xs uppercase tracking-wider"
              style={{ color: "var(--color-textSecondary)" }}
            >
              Try adjusting your search or filter
            </p>
          </div>
        )}
      
    </section>
  );
}
