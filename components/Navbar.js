"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useCartStore } from "@/lib/cart-store";
import CartDrawer from "./CartDrawer";
import ThemeSwitcher from "./ThemeSwitcher";
import { ShoppingBag, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const itemCount = useCartStore((s) =>
    s.items.reduce((a, i) => a + i.quantity, 0),
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "/#products", label: "Shop" },
    { href: "/products", label: "All Products" },
    { href: "/#about", label: "About" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 animate-header-enter ${
          scrolled ? "backdrop-blur-xl border-b py-3" : "bg-transparent py-5"
        }`}
        style={{
          backgroundColor: scrolled ? "var(--color-bg)" : "transparent",
          borderColor: scrolled ? "var(--color-border)" : "transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl tracking-[0.06em] font-light hover:animate-text-glow transition-all duration-300"
            style={{
              color: "var(--color-accent)",
              textShadow: "0 0 20px rgba(255, 215, 0, 0.3)",
            }}
          >
            DAEMA'S ESSENCE
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.18em] transition-colors duration-200"
                style={{ color: "var(--color-textSecondary)" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <ThemeSwitcher />
            <button
              onClick={() => setCartOpen(true)}
              style={{ color: "var(--color-textSecondary)" }}
              className="relative p-1 text-cream hover:text-gold transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {itemCount > 0 && (
                <span
                  className="absolute -top-1.5 -right-1.5 w-4.5 h-4.5 min-w-[18px] h-[18px] text-[9px] flex items-center justify-center rounded-full font-medium animate-scale-in"
                  style={{
                    backgroundColor: "var(--color-accent)",
                    color: "var(--color-primary)",
                  }}
                >
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden transition-colors"
              style={{ color: "var(--color-textSecondary)" }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <nav
            className="md:hidden animate-menu-open"
            style={{
              backgroundColor: "var(--color-bgAlt)",
              borderTop: "1px solid var(--color-border)",
            }}
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm uppercase tracking-[0.18em] transition-colors"
                  style={{ color: "var(--color-textSecondary)" }}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
