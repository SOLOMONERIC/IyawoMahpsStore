"use client";
/* eslint-disable react/prop-types */
import { useCartStore } from "@/lib/cart-store";
import { X, Minus, Plus, ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import Image from "next/image";
import { formatPrice } from "@/data/products";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CartDrawer({ open, onClose }) {
  const { items, removeItem, updateQty, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);
  const itemLabel = count === 1 ? "item" : "items";

  const validateEmail = (value) => {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value);
  };

  const handleCheckout = async () => {
    if (!items.length) return;
    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items, customerEmail: email }),
      });
      const data = await res.json();
      if (data.url) {
        clearCart();
        globalThis.location.href = data.url;
      } else {
        toast.error(data.error || "Checkout failed");
      }
    } catch (err) {
      console.error("Cart drawer checkout error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      {open && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close cart drawer"
          className="fixed inset-0 bg-rose/10 backdrop-blur-sm z-50 animate-fade-in"
        />
      )}

      {/* Drawer */}
      {open && (
        <dialog
          open
          className="fixed right-0 top-0 h-full w-full max-w-md bg-obsidian z-50 flex flex-col shadow-2xl"
          aria-modal="true"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/8">
            <div>
              <h2 className="font-display text-xl font-light tracking-wide">
                Your Bag
              </h2>
              <p className="text-mist text-xs mt-0.5 uppercase tracking-[0.12em]">
                {count} {itemLabel}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close cart drawer"
              className="text-mist hover:text-gold transition-colors p-1"
            >
              <X size={20} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center py-24 text-center">
                <ShoppingBag
                  size={40}
                  strokeWidth={1}
                  className="text-charcoal mb-4"
                />
                <p className="font-display text-2xl font-light text-mist/60 mb-2">
                  Your bag is empty
                </p>
                <p className="text-xs text-mist/40 uppercase tracking-wider">
                  Discover our collection
                </p>
                <button
                  onClick={onClose}
                  className="btn-outline mt-6 text-xs px-6"
                >
                  Start Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-4 py-4 border-b border-white/5"
                >
                  <div className="relative w-20 h-24 flex-shrink-0 overflow-hidden rounded-sm bg-ink">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-gold/70 uppercase tracking-wider mb-0.5">
                      {item.brand}
                    </p>
                    <p className="text-sm font-medium text-cream leading-snug mb-1 truncate">
                      {item.name}
                    </p>
                    {item.shade && (
                      <p className="text-xs text-mist/60 mb-2">{item.shade}</p>
                    )}
                    {item.volume && (
                      <p className="text-xs text-mist/60 mb-2">{item.volume}</p>
                    )}
                    <div className="flex items-center justify-between mt-auto">
                      {/* Qty controls */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-mist hover:border-gold hover:text-gold transition-colors"
                        >
                          <Minus size={10} />
                        </button>
                        <span className="text-sm w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-mist hover:border-gold hover:text-gold transition-colors"
                        >
                          <Plus size={10} />
                        </button>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-medium text-gold">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-mist/40 hover:text-rose-deep transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="px-6 py-5 border-t border-white/8 space-y-4">
              <div className="space-y-3">
                <label
                  htmlFor="drawer-email"
                  className="block text-xs uppercase tracking-[0.12em] text-mist/60"
                >
                  Email for order confirmation
                </label>
                <input
                  id="drawer-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setEmailError("");
                  }}
                  className="w-full rounded border border-white/10 bg-ink/80 px-3 py-3 text-sm text-cream outline-none transition focus:border-gold"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(emailError)}
                />
                {emailError && (
                  <p className="text-[11px] text-rose-deep">{emailError}</p>
                )}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs uppercase tracking-[0.15em] text-mist">
                  Total
                </span>
                <span className="font-display text-2xl shimmer-text">
                  {formatPrice(total)}
                </span>
              </div>
              <p className="text-[11px] text-mist/50 text-center">
                Shipping calculated at checkout
              </p>
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="btn-gold w-full flex items-center justify-center gap-2 relative"
              >
                <span>{loading ? "Redirecting..." : "Checkout"}</span>
                {!loading && <ArrowRight size={14} />}
              </button>
            </div>
          )}
        </dialog>
      )}
    </>
  );
}
