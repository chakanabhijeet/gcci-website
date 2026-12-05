"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import Reveal from "@/components/common/Reveal";
import SectionHeading from "@/components/common/SectionHeading";
import { awards, awardsIntro } from "@/data/awards";
import fx from "./awards.module.css";

const start = Math.max(0, awards.findIndex((a) => a.featured));
const arrow = "flex size-11 shrink-0 items-center justify-center rounded-full bg-blue-900 text-white shadow-lg transition hover:scale-110 hover:bg-blue-700";

export default function AwardsGallery() {
  const [active, setActive] = useState(start);
  const dialog = useRef(null);
  const touchX = useRef(null);
  const item = awards[active];
  const step = (n) => setActive((i) => (i + n + awards.length) % awards.length);

  // Left and right keys also move through the certificates while the viewer is open
  useEffect(() => {
    const onKey = (e) => {
      if (!dialog.current?.open) return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) step(dx > 0 ? -1 : 1);
  };

  // Tilt the certificate towards the mouse (not on touch screens)
  const onPointerMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - box.left) / box.width;
    const y = (e.clientY - box.top) / box.height;
    e.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
    e.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 10}deg`);
    e.currentTarget.style.setProperty("--x", `${x * 100}%`);
    e.currentTarget.style.setProperty("--y", `${y * 100}%`);
  };
  const onPointerLeave = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className={`${fx.glow} -left-32 top-20 bg-amber-400`} />
      <div aria-hidden className={`${fx.glow} -right-32 bottom-10 bg-blue-500`} />

      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow="Recognition" title={awardsIntro.heading} description={awardsIntro.text} />

        {/* Timeline */}
        <Reveal className="mt-12 flex items-start gap-3 sm:gap-6">
          <button type="button" aria-label="Previous certificate" onClick={() => step(-1)} className={arrow}>
            <ChevronLeft className="size-6" />
          </button>

          <div className="relative flex-1">
            {/* Line runs from the first dot to the last */}
            <div aria-hidden className="absolute top-[21px] h-1 rounded-full bg-slate-200 dark:bg-slate-700"
              style={{ left: `${50 / awards.length}%`, right: `${50 / awards.length}%` }}>
              <div className="h-full rounded-full bg-gradient-to-r from-blue-900 to-blue-400 transition-all duration-500"
                style={{ width: `${(active / Math.max(1, awards.length - 1)) * 100}%` }} />
            </div>

            <ol className="relative flex">
              {awards.map((a, i) => (
                <li key={a.image} className="flex-1">
                  <button type="button" onClick={() => setActive(i)} aria-current={i === active ? "step" : undefined}
                    className="group flex w-full flex-col items-center gap-2">
                    <span className="flex size-11 items-center justify-center">
                      <span className={`rounded-full border-4 border-white transition-all dark:border-slate-900 ${
                        i === active ? `${fx.pulse} size-7 bg-blue-500` : "size-5 bg-slate-300 group-hover:bg-blue-300"
                      }`} />
                    </span>
                    <span className={`px-1 text-center text-xs sm:text-sm ${i === active ? "font-semibold" : "text-muted-foreground"}`}>
                      {a.date || a.title}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <button type="button" aria-label="Next certificate" onClick={() => step(1)} className={arrow}>
            <ChevronRight className="size-6" />
          </button>
        </Reveal>

        {/* Selected certificate */}
        <article key={item.image}
          onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
          onTouchEnd={onTouchEnd}
          className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <div aria-live="polite" className={fx.rise}>
            {item.date && <p className="font-semibold text-blue-700 dark:text-blue-300">{item.date}</p>}
            <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{item.title}</h3>
            {item.description && <p className="mt-4 leading-relaxed text-muted-foreground">{item.description}</p>}
            <button type="button" onClick={() => dialog.current.showModal()}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700">
              <ZoomIn className="size-4" /> View certificate
            </button>
          </div>

          <div className={fx.fromRight}>
            <div onPointerMove={onPointerMove} onPointerLeave={onPointerLeave} className={fx.tilt}>
              <div className={`${fx.frame} shadow-2xl shadow-blue-900/25`}>
                <button type="button" aria-label={`Enlarge ${item.title}`} onClick={() => dialog.current.showModal()}
                  className="relative block h-[22rem] w-full overflow-hidden rounded-[1.6rem] bg-slate-50 dark:bg-slate-800 sm:h-[30rem]">
                  <Image src={item.image} alt={item.title} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-contain p-5" />
                  <span aria-hidden className={fx.glare} />
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* Full-size viewer: Esc or a click outside closes it */}
        <dialog ref={dialog} aria-label={item.title} onClick={(e) => e.target === dialog.current && dialog.current.close()}
          className="m-auto w-[min(60rem,94vw)] rounded-2xl bg-white p-4 text-slate-900 backdrop:bg-slate-950/85">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="font-semibold">{item.title}</p>
            <button type="button" aria-label="Close" onClick={() => dialog.current.close()}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200">
              <X className="size-5" />
            </button>
          </div>
          <div className="relative h-[75vh]">
            <Image src={item.image} alt={item.title} fill sizes="94vw" className="object-contain" />
          </div>
        </dialog>
      </div>
    </section>
  );
}