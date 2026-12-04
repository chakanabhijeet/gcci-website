import Image from "next/image";
import Reveal from "@/components/common/Reveal";
import { story, timeline } from "@/data/about";
import { images } from "@/data/home";

export default function CompanyStory() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="grid items-start gap-12 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">Company History</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Global Corporate Council India – GCCI / GCCI International LLP</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            {story.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="space-y-6 lg:col-span-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
            <Image src={images.about1} alt="GCCI team" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
          </div>
          <ol className="relative space-y-6 border-l-2 border-blue-500/30 pl-6">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[33px] top-1 size-4 rounded-full border-4 border-background bg-blue-600" />
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{t.year}</p>
                <p className="font-semibold">{t.title}</p>
                <p className="text-sm text-muted-foreground">{t.text}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}