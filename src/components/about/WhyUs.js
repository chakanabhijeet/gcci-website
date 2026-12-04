import Image from "next/image";
import { Check } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { whyUs } from "@/data/about";
import { images } from "@/data/home";

export default function WhyUs() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
          <Image src={images.about2} alt="GCCI at work" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">Why Choose Us</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What Makes GCCI Different</h2>
          <ul className="mt-8 space-y-4">
            {whyUs.map((w) => (
              <li key={w} className="flex items-center gap-3 text-lg">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white"><Check className="size-4" /></span>
                {w}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}