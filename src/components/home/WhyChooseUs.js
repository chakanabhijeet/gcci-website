import Image from "next/image";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { values } from "@/data/values";
import { images } from "@/data/home";

export default function WhyChooseUs() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="About GCCI" title="Why Choose Global Corporate Council India – GCCI" />
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
          <Image src={images.about} alt="GCCI team at work" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          <div className="absolute bottom-4 left-4 rounded-xl bg-background/90 px-4 py-3 shadow-lg backdrop-blur">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">Since 2017</p>
            <p className="text-xs text-muted-foreground">Rebranded as GCCI International LLP in 2023</p>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5 text-lg text-muted-foreground">
          <p>Founded in 2017 with a vision of delivering end-to-end solutions through global expertise, GCCI has evolved into a multifaceted enterprise.</p>
          <p>In 2023, we expanded and rebranded as GCCI International LLP, bringing consulting, automation, inspection and manufacturing solutions together under one roof.</p>
        </Reveal>
      </div>
      <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.07}>
            <Card className="group h-full transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="space-y-3 pt-6">
                <span className="inline-flex size-11 items-center justify-center rounded-lg bg-blue-600/10 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:text-blue-400">
                  <v.icon className="size-5" />
                </span>
                <h3 className="text-sm font-semibold uppercase tracking-wide">{v.title}</h3>
                <p className="text-sm text-muted-foreground">{v.text}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}