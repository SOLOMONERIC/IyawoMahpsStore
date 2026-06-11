"use client";

import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Amina Okonkwo",
    role: "Makeup Artist",
    content:
      "DAEMA'S ESSENCE has completely transformed my collection. The quality is unmatched, and the authenticity is guaranteed. I recommend them to all my clients.",
    rating: 5,
    image: "👩‍🦰",
  },
  {
    id: 2,
    name: "Chioma Adeyemi",
    role: "Beauty Enthusiast",
    content:
      "The curated selection is exceptional. Every product feels intentional and premium. This is luxury beauty done right.",
    rating: 5,
    image: "👩‍🎨",
  },
  {
    id: 3,
    name: "Zainab Ibrahim",
    role: "Fashion Blogger",
    content:
      "Outstanding customer service, lightning-fast shipping, and products that make you feel like royalty. Absolutely worth every naira.",
    rating: 5,
    image: "👸",
  },
];

export default function TestimonialSection() {
  return (
    <section
      className="py-28 px-6 relative overflow-hidden"
      style={{ backgroundColor: "var(--color-primary)" }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-20 right-[5%] w-72 h-72 rounded-full opacity-10"
          style={{ backgroundColor: "var(--color-accent)" }}
        />
        <div
          className="absolute bottom-20 left-[5%] w-96 h-96 rounded-full opacity-5"
          style={{ backgroundColor: "var(--color-accent)" }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex items-center justify-center gap-4 mb-6">
          <div
            className="h-px flex-1"
            style={{ backgroundColor: "var(--color-accent)", maxWidth: "60px" }}
          />
          <span
            className="text-[11px] uppercase tracking-[0.3em]"
            style={{ color: "var(--color-accent)" }}
          >
            Loved by Thousands
          </span>
          <div
            className="h-px flex-1"
            style={{ backgroundColor: "var(--color-accent)", maxWidth: "60px" }}
          />
        </div>

        <h2
          className="font-display text-[clamp(32px,6vw,60px)] font-light text-center mb-4 leading-[1.1]"
          style={{ color: "var(--color-secondary)" }}
        >
          What Our Customers Say
        </h2>

        <p
          className="text-center text-lg font-light mb-16 max-w-2xl mx-auto"
          style={{ color: "var(--color-textSecondary)" }}
        >
          Join thousands of beauty enthusiasts who've elevated their collection
          with our curated selection.
        </p>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.id}
              className="p-8 rounded-lg backdrop-blur-sm border"
              style={{
                backgroundColor: "var(--color-bgAlt)",
                borderColor: "var(--color-border)",
              }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, idx) => (
                  <Star
                    key={`${testimonial.id}-star-${idx}`}
                    size={16}
                    fill="currentColor"
                    style={{ color: "var(--color-accent)" }}
                  />
                ))}
              </div>

              {/* Content */}
              <p
                className="font-light leading-relaxed mb-6 text-sm"
                style={{ color: "var(--color-textPrimary)" }}
              >
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="text-3xl">{testimonial.image}</div>
                <div>
                  <p
                    className="font-medium text-sm"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    {testimonial.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: "var(--color-textSecondary)" }}
                  >
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
