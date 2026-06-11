"use client";

import { Mail, ArrowRight } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      toast.success("Welcome to our inner circle! ✨");
      setEmail("");
      setLoading(false);
    }, 1000);
  };

  return (
    <section
      className="py-24 px-6 relative overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-80 h-80 rounded-full opacity-10"
          style={{ backgroundColor: "var(--color-accent)" }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full opacity-10"
          style={{ backgroundColor: "var(--color-accent)" }}
        />
      </div>

      <div className="max-w-2xl mx-auto text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <Mail size={20} style={{ color: "var(--color-accent)" }} />
          <span
            className="text-[11px] uppercase tracking-[0.3em]"
            style={{ color: "var(--color-accent)" }}
          >
            Stay in the Loop
          </span>
        </div>

        <h2
          className="font-display text-[clamp(32px,5vw,56px)] font-light mb-4 leading-[1.1]"
          style={{ color: "var(--color-secondary)" }}
        >
          Get Exclusive Offers
        </h2>

        <p
          className="text-lg font-light mb-10"
          style={{ color: "var(--color-textSecondary)" }}
        >
          Be the first to know about new arrivals, exclusive launches, and
          special promotions.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 max-w-md mx-auto mb-6 p-1 rounded-lg"
          style={{
            backgroundColor: "var(--color-bgAlt)",
            border: "1px solid var(--color-border)",
          }}
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="flex-1 px-6 py-4 bg-transparent text-sm outline-none"
            style={{ color: "var(--color-textPrimary)" }}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 rounded-md text-sm font-medium uppercase tracking-wider transition-all disabled:opacity-60"
            style={{
              backgroundColor: "var(--color-accent)",
              color: "var(--color-primary)",
            }}
          >
            {loading ? (
              <div className="w-4 h-4">↻</div>
            ) : (
              <ArrowRight size={16} />
            )}
          </button>
        </form>

        <p className="text-xs" style={{ color: "var(--color-textSecondary)" }}>
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
