// import Image from "next/image";
// import Reveal from "@/components/common/Reveal";
// import TimelineWrapper from "@/components/common/TimelineWrapper";
// import { journey, journeyHighlights } from "@/data/journey";
// import { cn } from "@/lib/utils";

// export default function JourneyTimeline() {
//   return (
//     <section className="relative overflow-hidden">
//       {/* Background effects */}
//       <div aria-hidden className="pointer-events-none absolute inset-0">
//         <div className="blob absolute -left-24 top-40 size-80 rounded-full bg-blue-500/15 blur-3xl" />
//         <div className="blob absolute -right-24 top-[55%] size-96 rounded-full bg-cyan-400/15 blur-3xl" style={{ animationDelay: "-5s" }} />
//         <div className="dot-grid absolute inset-0" />
//       </div>

//       <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
//         {/* Highlights */}
//         <div className="mb-20 grid gap-4 sm:grid-cols-3">
//           {journeyHighlights.map((h, i) => (
//             <Reveal key={h.label} delay={i * 0.1}>
//               <div className="h-full rounded-2xl border bg-card p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
//                 <p className="text-shimmer text-5xl font-extrabold">{h.value}</p>
//                 <p className="mt-2 text-sm text-muted-foreground">{h.label}</p>
//               </div>
//             </Reveal>
//           ))}
//         </div>

//         {/* Timeline */}
//         <TimelineWrapper>
//           <ol className="space-y-14 md:space-y-24">
//             {journey.map((e, i) => {
//               const left = i % 2 === 0;
//               return (
//                 <li key={e.year} className="timeline-item relative grid gap-4 md:grid-cols-2 md:gap-20">
//                   {/* Marker on the line: dot on mobile, year badge on desktop */}
//                   {/* Marker on the line: circle only */}
// <span className="absolute left-4 top-6 z-10 flex -translate-x-1/2 items-center justify-center md:left-1/2">
//   <span className="absolute size-12 animate-ping rounded-full bg-blue-500/25" />
//   <span className="relative flex size-8 items-center justify-center rounded-full border-4 border-background bg-gradient-to-br from-blue-600 to-cyan-500 shadow-[0_0_0_5px_rgba(37,99,235,0.2),0_8px_20px_-4px_rgba(37,99,235,0.6)] md:size-10">
//     <span className="size-2.5 rounded-full bg-white md:size-3" />
//   </span>
// </span>

//                   {/* Card */}
//                   <Reveal className={cn("pl-12 md:pl-0", left ? "slide-l" : "slide-r md:order-2")}>
//                     <article className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
//                       <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
//                         <Image
//                           src={e.image}
//                           alt={`${e.year}: ${e.title}`}
//                           fill
//                           sizes="(min-width:768px) 45vw, 90vw"
//                           className="object-cover transition-transform duration-700 group-hover:scale-110"
//                         />
//                         <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
//                         <span className="absolute bottom-3 left-4 rounded-xl border border-white/30 bg-white/15 px-3.5 py-1.5 backdrop-blur-md">
//                           <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
//                             Milestone {String(i + 1).padStart(2, "0")}
//                           </span>
//                           <span className="block text-4xl font-black leading-none tracking-tight text-white drop-shadow-lg">
//                             {e.year}
//                           </span>
//                         </span>
//                       </div>
//                       <div className="p-5 sm:p-6">
//                         <h3 className="text-xl font-bold leading-snug transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
//                           {e.title}
//                         </h3>
//                         <p className="mt-2 leading-relaxed text-muted-foreground">{e.text}</p>
//                       </div>
//                     </article>
//                   </Reveal>

//                   {/* Big outlined year on the empty side (desktop) */}
//                   <div
//                     aria-hidden
//                     className={cn(
//                       "year-outline hidden select-none items-center text-[9rem] font-black leading-none md:flex",
//                       !left && "justify-end md:order-1"
//                     )}
//                   >
//                     {e.year}
//                   </div>
//                 </li>
//               );
//             })}
//           </ol>
//         </TimelineWrapper>
//       </div>
//     </section>
//   );
// }




import Image from "next/image";
import Reveal from "@/components/common/Reveal";
import TimelineWrapper from "@/components/common/TimelineWrapper";
import { journey, journeyHighlights } from "@/data/journey";
import { cn } from "@/lib/utils";

export default function JourneyTimeline() {
  return (
    <section className="relative overflow-hidden">
      {/* Background effects */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="blob absolute -left-24 top-40 size-80 rounded-full bg-blue-500/15 blur-3xl" />
        <div className="blob absolute -right-24 top-[55%] size-96 rounded-full bg-cyan-400/15 blur-3xl" style={{ animationDelay: "-5s" }} />
        <div className="dot-grid absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
        {/* Highlights */}
        <div className="mb-20 grid gap-4 sm:grid-cols-3">
          {journeyHighlights.map((h, i) => (
            <Reveal key={h.label} delay={i * 0.1}>
              <div className="h-full rounded-2xl border bg-card p-6 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
                <p className="text-shimmer text-5xl font-extrabold">{h.value}</p>
                <p className="mt-2 text-sm text-muted-foreground">{h.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Timeline */}
        <TimelineWrapper>
          <ol className="space-y-14 md:space-y-24">
            {journey.map((e, i) => {
              const left = i % 2 === 0;
              return (
                <li key={e.year} className="timeline-item relative grid gap-4 md:grid-cols-2 md:gap-20">
                  {/* Simple ring marker on the line */}
                  <span className="absolute left-4 top-8 z-10 -translate-x-1/2 md:left-1/2">
                    <span className="block size-7 rounded-full border-[5px] border-background bg-gradient-to-br from-blue-600 to-cyan-500 shadow-[0_0_0_2px_rgba(37,99,235,0.5),0_6px_14px_-2px_rgba(37,99,235,0.45)]" />
                  </span>

                  {/* Card */}
                  <Reveal className={cn("pl-12 md:pl-0", left ? "slide-l" : "slide-r md:order-2")}>
                    <article className="group overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                      <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                        <Image
                          src={e.image}
                          alt={`${e.year}: ${e.title}`}
                          fill
                          sizes="(min-width:768px) 45vw, 90vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                      </div>
                      <div className="p-5 sm:p-6">
                        <h3 className="text-xl font-bold leading-snug transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                          {e.title}
                        </h3>
                        <p className="mt-2 leading-relaxed text-muted-foreground">{e.text}</p>
                      </div>
                    </article>
                  </Reveal>

                  {/* Big gradient year on the empty side (desktop) */}
                  <div
                    aria-hidden
                    className={cn(
                      "hidden select-none items-center md:flex",
                      !left && "justify-end md:order-1"
                    )}
                  >
                    <span className="year-big text-[9rem] font-black leading-none">{e.year}</span>
                  </div>
                </li>
              );
            })}
          </ol>
        </TimelineWrapper>
      </div>
    </section>
  );
}