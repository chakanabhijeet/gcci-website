import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { services } from "@/data/services";

export default function ServicesPreview() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading eyebrow="What We Do" title="Our Services"
          description="Delivering comprehensive business, automation, inspection, and manufacturing solutions powered by global expertise." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08}>
              <Card className="group relative h-full overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-blue-600 to-cyan-400 transition-transform group-hover:scale-x-100" />
                <CardContent className="flex h-full flex-col gap-4 pt-6">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white"><s.icon className="size-6" /></span>
                  <h3 className="font-semibold leading-snug">{s.title}</h3>
                  <p className="flex-1 text-sm text-muted-foreground">{s.description}</p>
                  <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    Explore Now <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}