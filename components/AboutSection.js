"use client";
import CounterAnimation from "./CounterAnimation";

const stats = [
  { value: "200+", label: "Products" },
  { value: "5K+", label: "Happy Clients" },
  { value: "100%", label: "Authentic" },
  { value: "24/7", label: "Support" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-28 px-6 relative overflow-hidden"
      style={{ background: "var(--color-primary)" }}
    >
      {/* Background line decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px"
          style={{
            backgroundImage: `linear-gradient(to right, transparent, var(--color-accent), transparent)`,
            opacity: 0.2,
          }}
        />
        <div
          className="absolute top-0 right-[15%] w-px h-full"
          style={{
            backgroundImage: `linear-gradient(to bottom, transparent, var(--color-accent), transparent)`,
            opacity: 0.15,
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="flex items-center justify-center gap-4 mb-6 animate-fade-in">
          <div
            className="h-px flex-1"
            style={{ backgroundColor: "var(--color-accent)", opacity: 0.3 }}
          />
          <span
            className="text-[11px] uppercase tracking-[0.3em]"
            style={{ color: "var(--color-accent)" }}
          >
            Our Philosophy
          </span>
          <div
            className="h-px flex-1"
            style={{ backgroundColor: "var(--color-accent)", opacity: 0.3 }}
          />
        </div>

        <h2
          className="font-display text-[clamp(32px,6vw,72px)] font-light leading-[1.1] mb-8 animate-fade-up"
          style={{ color: "var(--color-secondary)" }}
        >
          Beauty is not a luxury —
          <br />
          <span className="italic shimmer-text">it's a right.</span>
        </h2>

        <p
          className="text-lg font-light leading-relaxed max-w-2xl mx-auto mb-16 animate-fade-up"
          style={{ color: "var(--color-textSecondary)" }}
        >
          At DAEMA'S ESSENCE, we curate the world's finest fragrances,
          cosmetics, and eyewear — sourced from iconic houses and emerging
          artisans — and bring them directly to you. Every product is authentic,
          every experience intentional.
        </p>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 border border-white/8"
          style={{ borderColor: "var(--color-border)" }}
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="px-6 py-10 text-center"
              style={{
                backgroundColor: "var(--color-bgAlt)",
                borderColor: "var(--color-border)",
              }}
            >
              <CounterAnimation
                end={stat.value}
                duration={2.5}
                label={stat.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
