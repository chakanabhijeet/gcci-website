import Image from "next/image";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { Globe } from "lucide-react";
import { experts, images } from "@/data/home";

export default function Alliances() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 py-24 text-white">
      <Image src={images.earth} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950/80 via-slate-950/40 to-slate-950/90" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading light eyebrow="Global Network" title="Building Alliances Beyond Borders" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {experts.map((e, i) => (
            <Reveal key={e.name} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-white/15 bg-white/10 p-5 text-center backdrop-blur-md transition-colors hover:bg-white/20">
                <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-blue-500/30"><Globe className="size-6" /></span>
                <h3 className="font-semibold">{e.name}</h3>
                <p className="mt-1 text-sm text-white/70">{e.role}</p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-cyan-300">{e.place}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}