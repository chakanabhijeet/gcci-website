import { Target, Eye } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import { mission, vision } from "@/data/about";

const items = [
  { icon: Target, title: "Our Mission", text: mission, grad: "from-blue-700 to-blue-500" },
  { icon: Eye, title: "Our Vision", text: vision, grad: "from-cyan-600 to-blue-600" },
];

export default function MissionVision() {
  return (
    <section className="bg-muted/40 py-20">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.title} delay={i * 0.1}>
            <div className={`h-full rounded-2xl bg-gradient-to-br ${it.grad} p-8 text-white shadow-lg transition-transform hover:-translate-y-1`}>
              <span className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-white/20"><it.icon className="size-6" /></span>
              <h2 className="text-2xl font-bold">{it.title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-white/90">{it.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}