// SectionHeading.js
import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600 dark:text-blue-400">{eyebrow}</p>
      <h2 className={`text-3xl font-bold tracking-tight sm:text-4xl ${light ? "text-white" : ""}`}>{title}</h2>
      {description && <p className={`mt-4 text-lg ${light ? "text-white/70" : "text-muted-foreground"}`}>{description}</p>}
    </Reveal>
  );
}