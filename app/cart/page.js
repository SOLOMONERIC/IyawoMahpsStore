"use client";
import { useCartStore } from "@/lib/cart-store";
import Image from "next/image";
import Link from "next/link";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { formatPrice } from "@/data/products";
import { useState } from "react";
import toast from "react-hot-toast";

export default function CartPage() {
  const { items, removeItem, updateQty, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);
  const itemCountLabel = itemCount === 1 ? "item" : "items";

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");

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
        toast.error(data.error || "Checkout failed. Please try again.");
      }
    } catch (err) {
      console.error("Checkout flow error:", err);
      toast.error("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-6 py-40">
        <div className="text-center">
          <ShoppingBag
            size={56}
            strokeWidth={0.8}
            className="mx-auto mb-6 text-mist/20"
          />
          <h1 className="font-display text-4xl font-light text-cream/50 mb-3">
            Your bag is empty
          </h1>
          <p className="text-mist/40 text-sm mb-8">
            Discover our collection and find something you love.
          </p>
          <Link href="/#products" className="btn-gold">
            <span>Continue Shopping</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 px-6 max-w-6xl mx-auto">
      <div>
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="font-display text-[clamp(32px,5vw,56px)] font-light text-cream">
              Your Bag
            </h1>
            <p className="text-mist/50 text-sm mt-1">
              {itemCount} {itemCountLabel}
            </p>
          </div>
          <Link
            href="/products"
            className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-mist/50 hover:text-gold transition-colors"
          >
            <ArrowLeft size={13} />
            Continue Shopping
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Items */}
          <div className="lg:col-span-2 space-y-0 divide-y divide-white/5">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-6 py-8 transition-opacity duration-300"
              >
                <Link
                  href={`/products/${item.id}`}
                  className="relative w-24 h-32 flex-shrink-0 overflow-hidden rounded-sm bg-charcoal"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </Link>
                <div className="flex-1">
                  <p className="text-[11px] uppercase tracking-[0.18em] text-gold/60 mb-1">
                    {item.brand}
                  </p>
                  <Link
                    href={`/products/${item.id}`}
                    className="font-display text-xl font-light text-cream hover:text-gold transition-colors"
                  >
                    {item.name}
                  </Link>
                  {item.shade && (
                    <p className="text-xs text-mist/50 mt-1">{item.shade}</p>
                  )}
                  {item.volume && (
                    <p className="text-xs text-mist/50 mt-0.5">{item.volume}</p>
                  )}

                  <div className="flex items-center justify-between mt-5">
                    <div className="flex items-center gap-3 border border-white/10 rounded-sm">
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="w-9 h-9 flex items-center justify-center text-mist hover:text-gold transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-sm w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="w-9 h-9 flex items-center justify-center text-mist hover:text-gold transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-display text-xl shimmer-text">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-mist/30 hover:text-rose-deep transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-charcoal/50 border border-white/8 p-6 sticky top-28 rounded-sm">
              <h2 className="font-display text-xl font-light mb-6 text-cream">
                Order Summary
              </h2>
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between text-mist/60">
                  <span>
                    Subtotal ({itemCount} item{itemCount === 1 ? "" : "s"})
                  </span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-mist/60">
                  <span>Shipping</span>
                  <span className="text-gold/70">Calculated at checkout</span>
                </div>
              </div>
              <div className="space-y-3 mb-6">
                <label
                  htmlFor="checkout-email"
                  className="block text-sm text-mist/60"
                >
                  Email for order confirmation
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setEmailError("");
                  }}
                  className="w-full rounded border border-white/10 bg-charcoal/80 px-4 py-3 text-sm text-cream outline-none transition focus:border-gold"
                  placeholder="you@example.com"
                  aria-invalid={Boolean(emailError)}
                />
                {emailError && (
                  <p className="text-xs text-rose-deep mt-1">{emailError}</p>
                )}
              </div>
              <div className="border-t border-white/8 pt-4 mb-6 flex justify-between items-center">
                <span className="text-xs uppercase tracking-[0.15em] text-mist/60">
                  Total
                </span>
                <span className="font-display text-3xl shimmer-text">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={loading}
                className="btn-gold w-full flex items-center justify-center gap-2 mb-3"
              >
                <span>
                  {loading
                    ? "Redirecting to payment..."
                    : "Proceed to Checkout"}
                </span>
                {!loading && <ArrowRight size={14} />}
              </button>
              <p className="text-[10px] text-center text-mist/30 uppercase tracking-[0.12em]">
                Secured by Paystack · SSL Encrypted
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
