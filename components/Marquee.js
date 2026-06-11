"use client";

export default function Marquee() {
  const items = [
    "Free Shipping Over ₦50,000",
    "✦",
    "Authentic Luxury Products",
    "✦",
    "Secure Checkout",
    "✦",
    "Easy Returns Within 14 Days",
    "✦",
    "New Arrivals Weekly",
    "✦",
    "Free Shipping Over ₦50,000",
    "✦",
    "Authentic Luxury Products",
    "✦",
    "Secure Checkout",
    "✦",
    "Easy Returns Within 14 Days",
    "✦",
    "New Arrivals Weekly",
    "✦",
  ];

  return (
    <div
      className="border-y py-3.5 overflow-hidden"
      style={{
        backgroundColor: "var(--color-bgAlt)",
        borderColor: "var(--color-border)",
      }}
    >
      <div className="flex overflow-hidden marquee-track whitespace-nowrap gap-8">
        <div className="flex gap-8 shrink-0 animate-marquee">
          {items.map((item, i) => (
            <span
              key={i}
              className="text-[11px] uppercase tracking-[0.2em] shrink-0"
              style={{ color: "var(--color-accent)" }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
