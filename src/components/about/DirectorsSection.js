import Image from "next/image";
import { Quote } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import TiltCard from "@/components/common/TiltCard";
import SectionHeading from "@/components/common/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { directors, directorsIntro } from "@/data/directors";

export default function DirectorsSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background effects */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob absolute -left-24 top-20 size-80 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="blob absolute -right-24 bottom-24 size-96 rounded-full bg-cyan-400/15 blur-3xl" style={{ animationDelay: "-5s" }} />
        <div className="dot-grid absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow={directorsIntro.eyebrow} title={directorsIntro.title} />

        <div className="space-y-28">
          {directors.map((d, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={d.name} className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
                {/* Photo */}
                <Reveal className={`lg:col-span-2 ${flip ? "lg:order-2 slide-r" : "slide-l"}`}>
                  <TiltCard className="relative mx-auto max-w-sm">
                    <div aria-hidden className={`absolute inset-0 rounded-3xl bg-blue-600/20 ${flip ? "-translate-x-4" : "translate-x-4"} translate-y-4`} />

                    {/* animated gradient border */}
                    <div className="gradient-frame relative rounded-3xl p-1 shadow-2xl">
                      <div className="shine relative aspect-[4/5] overflow-hidden rounded-[1.35rem] bg-slate-900">
                        <Image src={d.photo} alt={`${d.name}, ${d.role}`} fill sizes="(min-width:1024px) 30vw, 80vw" className="object-cover object-top" />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent p-5 pt-20 text-white">
                          <p className="text-lg font-bold">{d.name}</p>
                          <p className="text-sm text-white/80">{d.role}</p>
                        </div>
                      </div>
                    </div>

                    {/* floating role chip */}
                    <span className={`float-y absolute top-8 hidden rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-blue-700 shadow-xl sm:block ${flip ? "-right-5" : "-left-5"}`}>
                      {d.role}
                    </span>
                  </TiltCard>
                </Reveal>

                {/* Text */}
                <Reveal delay={0.1} className={`relative lg:col-span-3 ${flip ? "slide-l" : "slide-r"}`}>
                  <span aria-hidden className="pointer-events-none absolute -top-14 right-0 select-none text-[9rem] font-black leading-none text-blue-600/10 dark:text-white/5">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <Badge className="relative bg-blue-600 text-white hover:bg-blue-600">{d.role}</Badge>
                  <h3 className="text-shimmer relative mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">{d.name}</h3>
                  <span aria-hidden className="grow-line mt-4 block h-1 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500" />

                  <Quote aria-hidden className="relative mt-6 size-9 text-blue-600/30" />
                  <p className="relative mt-2 text-lg leading-relaxed text-muted-foreground">{d.bio}</p>

                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {d.focus.map((f, j) => (
                      <Badge key={f} variant="secondary" style={{ "--i": j }} className="chip-pop cursor-default px-3 py-1 text-sm hover:bg-blue-600 hover:text-white">
                        {f}
                      </Badge>
                    ))}
                  </div>

                  <div className="relative mt-8 border-l-4 border-blue-600 pl-4">
                    <p className="text-sm text-muted-foreground">Best Regards,</p>
                    <p className="font-serif text-2xl italic text-blue-600 dark:text-blue-400">{d.name}</p>
                  </div>
                </Reveal>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}