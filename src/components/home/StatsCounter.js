"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/home";

function Counter({ to, suffix }) {
  const ref = useRef(null);
  const [n, setN] = useState(to); // final value shown by default

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf;
    const r = el.getBoundingClientRect();
    if (r.top >= window.innerHeight) setN(0); // below the fold: start from 0

    const run = () => {
      const t0 = performance.now();
      const tick = (t) => {
        const p = Math.min((t - t0) / 1800, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setN(0);
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { run(); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [to]);

  return <span ref={ref}>{n}{suffix}</span>;
}

export default function StatsCounter() {
  const [year, setYear] = useState(2026);
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-600 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="mb-10 text-center text-2xl font-semibold">Global Corporate Council India</h2>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-bold sm:text-5xl">
                <Counter to={s.since ? year - s.since : s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm text-white/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}