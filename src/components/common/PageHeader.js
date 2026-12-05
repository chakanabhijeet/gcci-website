import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({ title, crumbs = [], description, eyebrow }) {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div aria-hidden className="hero-bg absolute inset-0 -z-10" />
      <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <nav aria-label="Breadcrumb" className="fade-up flex flex-wrap items-center gap-1 text-sm text-white/70">
          <Link href="/" className="transition-colors hover:text-white">Home</Link>
          {crumbs.map((c) => (
            <span key={c} className="flex items-center gap-1">
              <ChevronRight className="size-4" />
              {c}
            </span>
          ))}
        </nav>
        {eyebrow && (
          <p className="fade-up mt-6 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300" style={{ "--d": "0.05s" }}>
            {eyebrow}
          </p>
        )}
        <h1 className={`fade-up max-w-4xl text-4xl font-bold tracking-tight sm:text-5xl ${eyebrow ? "mt-4" : "mt-4"}`} style={{ "--d": "0.1s" }}>
          {title}
        </h1>
        {description && (
          <p className="fade-up mt-5 max-w-2xl text-lg text-white/75" style={{ "--d": "0.2s" }}>{description}</p>
        )}
      </div>
    </section>
  );
}