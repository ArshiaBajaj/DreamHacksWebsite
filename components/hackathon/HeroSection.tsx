"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { APPLICATION_FORM_URL, EVENT_DATE, HERO_IMAGE } from "./site-data";
import AnimateIn, { useCountdown } from "./ui/AnimateIn";

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[56px] sm:min-w-[64px]">
      <motion.span
        key={value}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-xl sm:text-2xl font-serif font-bold text-white tabular-nums"
      >
        {String(value).padStart(2, "0")}
      </motion.span>
      <span className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60 mt-1">
        {label}
      </span>
    </div>
  );
}

export default function HeroSection() {
  const countdown = useCountdown(EVENT_DATE);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-adventure-ink"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={reduceMotion ? { scale: 1 } : { scale: 1.06 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 24, ease: "linear", repeat: Infinity, repeatType: "reverse" }
        }
      >
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          className="object-cover object-[55%_35%]"
          sizes="100vw"
        />
      </motion.div>

      <div className="absolute inset-0 cinematic-vignette" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-b from-adventure-ink/70 via-adventure-ink/45 to-adventure-ink/80" aria-hidden />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_42%,rgba(15,35,50,0.75)_0%,transparent_70%)]"
        aria-hidden
      />
      <div className="absolute inset-0 film-grain pointer-events-none" aria-hidden />

      <div className="relative z-10 w-full max-w-3xl px-5 sm:px-8 pt-32 pb-36">
        <div className="cinematic-panel text-center mx-auto px-6 sm:px-10 py-10 sm:py-12">
          <AnimateIn>
            <span className="cinematic-eyebrow mb-6 inline-block">
              Aug 30, 2026 · Instructional Center · 9 AM–6 PM
            </span>
          </AnimateIn>

          <AnimateIn delay={0.08}>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-[3.5rem] font-bold text-white leading-[1.08] mb-5 cinematic-title">
              Your Island Adventure
              <span className="block text-adventure-sun mt-2 italic font-medium">Starts Here</span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.16}>
            <p className="text-white/90 text-base sm:text-lg max-w-lg mx-auto leading-relaxed mb-8">
              DreamHacks is a free hackathon at Georgia Tech built by high school students, for high
              school students across Georgia. Code, create, and explore — about 150 spots.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.24}>
            <div className="inline-flex items-center justify-center gap-2 sm:gap-4 mb-8 px-5 sm:px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15">
              <CountdownUnit value={countdown.days} label="Days" />
              <span className="text-white/40 font-light text-lg pb-4">:</span>
              <CountdownUnit value={countdown.hours} label="Hours" />
              <span className="text-white/40 font-light text-lg pb-4">:</span>
              <CountdownUnit value={countdown.minutes} label="Mins" />
              <span className="text-white/40 font-light text-lg pb-4 hidden sm:inline">:</span>
              <div className="hidden sm:block">
                <CountdownUnit value={countdown.seconds} label="Secs" />
              </div>
            </div>
          </AnimateIn>

          <AnimateIn delay={0.32}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={APPLICATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="cinematic-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 group"
              >
                Interest Form
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
              <a href="#map" className="cinematic-btn-ghost w-full sm:w-auto">
                Explore the Island
              </a>
            </div>
          </AnimateIn>
        </div>
      </div>

      <a
        href="#map"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-white/50 hover:text-white/90 transition-colors"
        aria-label="Scroll to map"
      >
        <span className="text-[10px] uppercase tracking-[0.25em] font-semibold">Scroll</span>
        <ChevronDown size={22} className="animate-bounce" />
      </a>
    </section>
  );
}
