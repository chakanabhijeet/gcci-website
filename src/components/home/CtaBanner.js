import Image from "next/image";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { images } from "@/data/home";

export default function CtaBanner() {
  return (
    <section className="relative isolate mx-auto mb-20 max-w-7xl overflow-hidden rounded-3xl bg-blue-700 px-6 py-16 text-center text-white sm:px-12">
      <Image src={images.cta} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-25" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-800/90 to-cyan-700/80" />
      <h2 className="text-3xl font-bold sm:text-4xl">Ready to inspire excellence in your organization?</h2>
      <p className="mx-auto mt-4 max-w-2xl text-white/80">Talk to our experts about TPM, automation, IoT and AI solutions tailored to your plant.</p>
      <Link href="/contact" className={cn(buttonVariants({ size: "lg" }), "mt-8 bg-white text-blue-700 hover:bg-white/90")}>Get a Free Quote</Link>
    </section>
  );
}