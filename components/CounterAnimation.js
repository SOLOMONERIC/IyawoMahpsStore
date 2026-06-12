"use client";
/* eslint-disable react/prop-types */

import { useEffect, useRef, useState } from "react";

export default function CounterAnimation({
  end,
  duration = 2.5,
  label,
  className = "",
}) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime;
    let rafId;

    const animate = (currentTime) => {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / (duration * 1000), 1);

      // Parse end value to extract number
      const endValue = Number.parseInt(end.toString().replace(/\D/g, ""), 10);
      const currentCount = Math.floor(endValue * progress);
      setCount(currentCount);

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafId);
  }, [isVisible, end, duration]);

  // Format the value with the suffix (+ or K, etc.)
  const getSuffix = () => {
    const endStr = end.toString();
    return endStr.replace(/\d/g, "");
  };

  return (
    <div ref={ref} className={`text-center ${className}`}>
      <div className="font-display text-4xl font-light mb-2 tracking-wider">
        <span className="relative">
          <span
            className="absolute inset-0 blur-sm opacity-40"
            style={{ color: "var(--color-accent)" }}
          >
            {count}
            {getSuffix()}
          </span>
          <span
            style={{ color: "var(--color-accent)" }}
            className="relative block animate-pulse-subtle"
          >
            {count}
            {getSuffix()}
          </span>
        </span>
      </div>
      <p
        className="text-[11px] uppercase tracking-[0.2em]"
        style={{ color: "var(--color-textSecondary)" }}
      >
        {label}
      </p>
    </div>
  );
}
