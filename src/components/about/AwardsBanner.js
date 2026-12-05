import Image from "next/image";
import Link from "next/link";
import { awardsIntro } from "@/data/awards";
import fx from "./awards.module.css";

const sparks = [8, 18, 29, 41, 55, 67, 79, 91];

export default function AwardsBanner() {
  return (
    <section className="relative isolate flex min-h-[26rem] items-center overflow-hidden bg-slate-950 text-white lg:min-h-[36rem]">
      <Image src={awardsIntro.banner} alt="A GCCI certificate being presented" fill priority sizes="100vw" className={`${fx.zoom} -z-20 object-cover object-[72%_center]`} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-950/95 via-blue-950/60 to-transparent" />
      <div aria-hidden className={fx.sweep} />
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {sparks.map((left, i) => (
          <span key={left} className={fx.spark} style={{ left: `${left}%`, animationDelay: `${i * 1.1}s` }} />
        ))}
      </div>
      <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6">
        <nav aria-label="Breadcrumb" className={`${fx.rise} mb-5 text-sm text-white/75`}>
          <Link href="/" className="hover:text-white">Home</Link> / About Us / Awards And Certifications
        </nav>
        <h1 className={`${fx.rise} max-w-xl text-4xl font-bold leading-tight drop-shadow-lg sm:text-6xl`} style={{ animationDelay: "0.15s" }}>{awardsIntro.title}</h1>
        <span aria-hidden className={`${fx.shimmer} mt-6 block h-1 w-28 rounded-full`} />
        <p className={`${fx.rise} mt-5 max-w-md text-lg text-white/90`} style={{ animationDelay: "0.35s" }}>{awardsIntro.tagline}</p>
      </div>
    </section>
  );
}