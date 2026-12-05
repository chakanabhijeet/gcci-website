"use client";
import { useEffect, useRef } from "react";

export default function TimelineWrapper({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const update = () => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="relative" style={{ "--p": 0 }}>
      <div aria-hidden className="absolute bottom-0 left-4 top-0 w-0.5 -translate-x-1/2 rounded-full bg-border md:left-1/2" />
      <div
        aria-hidden
        className="absolute left-4 top-0 w-0.5 -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-600 to-cyan-400 shadow-[0_0_14px_rgba(37,99,235,0.7)] md:left-1/2"
        style={{ height: "calc(var(--p) * 100%)" }}
      />
      {children}
    </div>
  );
}