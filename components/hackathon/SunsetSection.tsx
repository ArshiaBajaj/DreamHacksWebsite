"use client";

import Image from "next/image";
import { SITE_IMAGE } from "./site-data";
import AnimateIn from "./ui/AnimateIn";
import { HiddenTreasure } from "./voyage/TreasureEasterEgg";

export default function SunsetSection() {
  return (
    <section
      id="sunset"
      className="relative min-h-[55vh] flex items-center justify-center overflow-hidden bg-adventure-ink"
    >
      <Image
        src={SITE_IMAGE}
        alt=""
        fill
        className="object-cover object-[75%_15%] opacity-90"
        sizes="100vw"
      />
      <div className="absolute inset-0 cinematic-vignette" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-adventure-ink via-adventure-ink/60 to-adventure-ink/30" />

      <HiddenTreasure id="shell-sunset" className="top-[20%] right-[15%]" />

      <div className="relative z-10 text-center px-5 max-w-2xl py-20">
        <div className="cinematic-panel px-8 py-10 sm:px-12 sm:py-12">
          <AnimateIn>
            <span className="cinematic-eyebrow mb-5 inline-block">Golden Hour</span>
          </AnimateIn>
          <AnimateIn delay={0.08}>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight cinematic-title">
              Sunset at the
              <span className="block text-adventure-sun italic font-medium mt-1">End of the Voyage</span>
            </h2>
          </AnimateIn>
          <AnimateIn delay={0.16}>
            <p className="text-white/80 text-sm sm:text-base leading-relaxed">
              As the sun dips below the horizon, crews gather to demo projects, swap stories, and
              celebrate a weekend of building together.
            </p>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
