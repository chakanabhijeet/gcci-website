import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { tagline } from "@/data/about";

export default function AboutCta() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
      <div className="rounded-3xl bg-gradient-to-r from-blue-700 to-cyan-600 px-6 py-14 text-center text-white sm:px-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/70">Global Corporate Council India</p>
        <h2 className="mx-auto mt-3 max-w-3xl text-2xl font-bold italic sm:text-3xl">“{tagline}”</h2>
        <p className="mx-auto mt-5 max-w-2xl text-white/85">
          Have a question or project in mind? We’d love to hear from you! Reach out to our team. We’re here to turn your ideas into meaningful outcomes.
        </p>
        <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "mt-8 bg-white text-blue-700 hover:bg-white/90")}>
          Get In Touch →
        </Link>
      </div>
    </section>
  );
}