import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { images } from "@/data/home";
import { partners } from "@/data/partners";

const d = (s) => ({ "--d": `${s}s` });

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <div aria-hidden className="hero-bg absolute inset-0 -z-10" />
      <div aria-hidden className="hero-grid absolute inset-0 -z-10" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="fade-up inline-block rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/90" style={d(0)}>
            Global Corporate Council India – GCCI / GCCI International LLP
          </p>
          <h1 className="fade-up mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl" style={d(0.1)}>
            GCCI International –{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              Inspiring Global Excellence
            </span>
          </h1>
          <p className="fade-up mt-6 max-w-xl text-lg text-white/75 sm:text-xl" style={d(0.2)}>
            Transforming Organizations Through Knowledge, Innovation, and Collaboration.
          </p>
          <div className="fade-up mt-10 flex flex-wrap gap-4" style={d(0.3)}>
            <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "bg-blue-600 text-white hover:bg-blue-500")}>
              Get a Free Quote <ArrowRight className="ml-1 size-4" />
            </Link>
            <Link href="/services/advocacy-assessment" className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-white/30 bg-white/5 text-white hover:bg-white/15 hover:text-white")}>
              Our Services
            </Link>
          </div>
          <dl className="fade-up mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-white/15 pt-8" style={d(0.4)}>
            {[["2017", "Founded"], [`${partners.length}+`, "Business Partners"], ["5", "Global Experts"]].map(([v, l]) => (
              <div key={l}>
                <dt className="text-3xl font-bold">{v}</dt>
                <dd className="text-sm text-white/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="fade-up relative" style={d(0.25)}>
          <div aria-hidden className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-blue-500/40 to-cyan-400/30 blur-2xl" />
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/15 shadow-2xl">
            <Image src={images.hero} alt="GCCI team receiving certificates" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-center" />
          </div>
          <div className="absolute -bottom-5 left-5 rounded-xl bg-white px-4 py-3 text-slate-900 shadow-xl">
            <p className="text-xl font-bold text-blue-600">Since 2017</p>
            <p className="text-xs text-slate-500">Rebranded GCCI International LLP, 2023</p>
          </div>
        </div>
      </div>
    </section>
  );
}