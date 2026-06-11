"use client";
import Link from "next/link";
import { ArrowDown } from "lucide-react";

const words = ["PERFUME", "LIPGLOSS", "EYEWEAR", "GLOW"];

export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      <style>{`
        @keyframes fadeUp {
          0%   { opacity: 0; transform: translateY(28px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes shimmerMove {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes bounceSoft {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-6px); }
        }
        @keyframes lineGrow {
          0%   { transform: scaleX(0); }
          100% { transform: scaleX(1); }
        }

        .fade-up-1 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.5s both; }
        .fade-up-2 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.7s both; }
        .fade-up-3 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.9s both; }
        .fade-up-4 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.1s both; }
        .fade-up-5 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.3s both; }
        .fade-up-6 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.5s both; }
        .fade-up-7 { animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 1.7s both; }

        .shimmer-text {
          background: linear-gradient(
            120deg,
            var(--color-secondary) 0%,
            var(--color-secondary) 30%,
            var(--color-accent) 50%,
            var(--color-secondary) 70%,
            var(--color-secondary) 100%
          );
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmerMove 4s linear 1.5s infinite;
        }

        .bounce-arrow {
          animation: bounceSoft 1.8s ease-in-out infinite;
        }

        .eyebrow-line {
          animation: lineGrow 0.6s ease-out 0.6s both;
          transform-origin: center;
        }

        .tag-pill {
          transition: background-color 0.2s ease, color 0.2s ease;
        }
        .tag-pill:hover {
          background-color: var(--color-accent);
          color: var(--color-primary);
        }
      `}</style>

      {/* ── Foreground content ── */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <div className="fade-up-1 flex items-center justify-center gap-4 mb-8">
          <div
            className="eyebrow-line h-px w-8"
            style={{ backgroundColor: "var(--color-accent)" }}
          />
          <span
            className="text-[11px] uppercase tracking-[0.3em]"
            style={{ color: "var(--color-textSecondary)" }}
          >
            Luxury Beauty &amp; Fragrance
          </span>
          <div
            className="eyebrow-line h-px w-8"
            style={{ backgroundColor: "var(--color-accent)" }}
          />
        </div>

        {/* Main heading */}
        <div className="fade-up-2 overflow-hidden mb-2">
          <h1
            className="font-display text-[clamp(56px,12vw,140px)] font-light leading-[0.9] tracking-[-0.02em]"
            style={{ color: "var(--color-secondary)" }}
          >
            Elevate
          </h1>
        </div>

        <div className="fade-up-3 overflow-hidden mb-10">
          <div className="shimmer-text font-display text-[clamp(56px,12vw,140px)] font-light leading-[0.9] tracking-[-0.02em] italic">
            Your Beauty
          </div>
        </div>

        {/* Category pills */}
        <div className="fade-up-4 flex items-center justify-center gap-3 mb-12 flex-wrap">
          {words.map((word) => (
            <span
              key={word}
              className="tag-pill text-[11px] uppercase tracking-[0.25em] px-4 py-1.5 rounded-full font-light cursor-default"
              style={{
                border: "1px solid var(--color-accent)",
                color: "var(--color-accent)",
              }}
            >
              {word}
            </span>
          ))}
        </div>

        {/* CTAs */}
        <div className="fade-up-5 flex items-center justify-center gap-4 flex-wrap">
          <Link href="#products" className="btn-gold">
            <span>Shop Collection</span>
          </Link>
          <Link href="#about" className="btn-outline">
            Our Story
          </Link>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="fade-up-7 absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span
          className="text-[10px] uppercase tracking-[0.25em]"
          style={{ color: "var(--color-textSecondary)" }}
        >
          Scroll
        </span>
        <div className="bounce-arrow" style={{ color: "var(--color-accent)" }}>
          <ArrowDown size={14} />
        </div>
      </div>

      {/* ── Bottom fade ── */}
      <div
        className="absolute bottom-0 left-0 right-0 h-40 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(to top, var(--color-primary), transparent)`,
        }}
      />
    </section>
  );
}
