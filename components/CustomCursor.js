"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const outlinePos = useRef({ x: 0, y: 0 });
  const raf = useRef(null);

  useEffect(() => {
    const isMobile = globalThis.matchMedia("(pointer: coarse)").matches;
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

    // Use event delegation (pointerover/pointerout) to avoid adding listeners
    // to every single anchor/button and to prevent leaked listeners.
    const onPointerOver = (e) => {
      const el = e.target?.closest?.("a, button, [data-cursor]");
      if (el) outlineRef.current?.classList.add("hovering");
    };
    const onPointerOut = (e) => {
      const el = e.target?.closest?.("a, button, [data-cursor]");
      if (el) outlineRef.current?.classList.remove("hovering");
    };

    globalThis.addEventListener("mousemove", moveDot);
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);

    raf.current = requestAnimationFrame(animateOutline);
    return () => {
      globalThis.removeEventListener("mousemove", moveDot);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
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
