import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { partners } from "@/data/partners";

// n = logos in ring, r = radius, s = logo size (fractions of the orbit size), dur = seconds per rotation
const rings = [
  { n: 8, r: 0.2, s: 0.115, dur: 60, dir: "normal" },
  { n: 14, r: 0.33, s: 0.098, dur: 90, dir: "reverse" },
  { n: 20, r: 0.445, s: 0.082, dur: 120, dir: "normal" },
];

export default function PartnersGrid() {
  let cursor = 0;
  return (
    <section className="overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Trusted Worldwide"
          title="Our Business Partners"
          description={`${partners.length} organizations trust GCCI. Hover over any logo to enlarge it.`}
        />

        <div className="orbit">
          <div aria-hidden className="orbit-glow absolute inset-0 rounded-full" />

          {/* Center badge (placed first so logos always paint above its glow) */}
          <div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{ width: "calc(var(--orbit) * 0.24)", height: "calc(var(--orbit) * 0.24)" }}
          >
            <div className="flex size-full flex-col items-center justify-center rounded-full bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-center text-white ring-4 ring-white shadow-[0_0_0_14px_rgba(59,130,246,0.15),0_0_0_28px_rgba(59,130,246,0.07)] dark:ring-white/30">
              <span className="font-extrabold leading-none tracking-tight" style={{ fontSize: "clamp(20px, calc(var(--orbit) * 0.06), 58px)" }}>
                GCCI
              </span>
              <span className="mt-1 px-2 font-medium leading-tight text-white/90" style={{ fontSize: "clamp(8px, calc(var(--orbit) * 0.018), 15px)" }}>
                Global Corporate
                <br />
                Council India
              </span>
              <span className="mt-2 hidden rounded-full bg-white/20 px-3 py-0.5 font-semibold sm:inline-block" style={{ fontSize: "clamp(9px, calc(var(--orbit) * 0.016), 13px)" }}>
                {partners.length}+ Partners
              </span>
            </div>
          </div>

          {rings.map((ring, ri) => {
            const items = partners.slice(cursor, cursor + ring.n);
            cursor += ring.n;
            return (
              <div key={ri}>
                <div
                  aria-hidden
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-blue-500/30"
                  style={{ width: `calc(var(--orbit) * ${ring.r * 2})`, height: `calc(var(--orbit) * ${ring.r * 2})` }}
                />
                <div className="orbit-ring" style={{ "--dur": `${ring.dur}s`, "--dir": ring.dir }}>
                  {items.map((p, i) => (
                    <div
                      key={p.id}
                      className="orbit-item"
                      style={{
                        "--angle": `${(360 / ring.n) * i + ri * 15}deg`,
                        "--r": `calc(var(--orbit) * ${ring.r})`,
                        "--size": `calc(var(--orbit) * ${ring.s})`,
                      }}
                    >
                      <div className="orbit-logo">
                        <div className="orbit-card relative size-full rounded-full bg-white shadow-md ring-1 ring-black/10 dark:ring-white/20">
                          <Image src={p.logo} alt={p.name} fill sizes="200px" className="object-contain p-[16%]" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}