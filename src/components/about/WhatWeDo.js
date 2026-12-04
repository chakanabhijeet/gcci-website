import { Check } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { focusAreas, practices, benefits } from "@/data/about";

export default function WhatWeDo() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <SectionHeading eyebrow="What We Do" title="A Consortium of Global Expertise"
        description="Training workshops and deployment support for a wide array of best practices and business strategies." />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {focusAreas.map((f, i) => (
          <Reveal key={f.title} delay={i * 0.08}>
            <Card className="group h-full transition-all hover:-translate-y-1 hover:shadow-lg">
              <CardContent className="space-y-3 pt-6">
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:text-blue-400">
                  <f.icon className="size-6" />
                </span>
                <h3 className="font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.text}</p>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-14 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">Our teams guide clients through</p>
        <div className="flex flex-wrap justify-center gap-2">
          {practices.map((p) => <Badge key={p} variant="secondary" className="px-3 py-1 text-sm">{p}</Badge>)}
        </div>
      </Reveal>

      <Reveal className="mt-14">
        <div className="grid gap-4 rounded-2xl border bg-card p-6 sm:grid-cols-3">
          {benefits.map((b) => (
            <div key={b} className="flex items-center gap-3">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"><Check className="size-4" /></span>
              <span className="font-medium">{b}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}