"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const outlinePos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const isMobile = window.matchMedia("(pointer: coarse)").matches;
    if (isMobile) return;

    let lastMouseTime = 0;
    const moveDot = (e) => {
      const now = Date.now();
      if (now - lastMouseTime < 8) return; // Throttle to ~120fps max
      lastMouseTime = now;

      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };

    const animateOutline = () => {
      outlinePos.current.x += (pos.current.x - outlinePos.current.x) * 0.13;
      outlinePos.current.y += (pos.current.y - outlinePos.current.y) * 0.13;
      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate(${outlinePos.current.x}px, ${outlinePos.current.y}px) translate(-50%, -50%)`;
      }
      raf.current = requestAnimationFrame(animateOutline);
    };

    const addHover = () => outlineRef.current?.classList.add("hovering");
    const removeHover = () => outlineRef.current?.classList.remove("hovering");

    window.addEventListener("mousemove", moveDot);
    document.querySelectorAll("a, button, [data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    raf.current = requestAnimationFrame(animateOutline);
    return () => {
      window.removeEventListener("mousemove", moveDot);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={outlineRef} className="cursor-outline" />
    </>
  );
}
