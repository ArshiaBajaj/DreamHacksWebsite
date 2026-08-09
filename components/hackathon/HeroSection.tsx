"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { APPLICATION_FORM_URL, EVENT_DATE, HERO_IMAGE } from "./site-data";
import AnimateIn, { useCountdown } from "./ui/AnimateIn";

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center min-w-[52px] sm:min-w-[60px]">
      <motion.span
        key={value}
        initial={{ y: -6, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-xl sm:text-2xl font-extrabold text-adventure-ink tabular-nums"
      >
        {String(value).padStart(2, "0")}
      </motion.span>
      <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-[0.16em] text-adventure-muted mt-1">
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
      className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden bg-[#b8e4f4]"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1 }}
        animate={reduceMotion ? { scale: 1 } : { scale: 1.04 }}
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 28, ease: "linear", repeat: Infinity, repeatType: "reverse" }
        }
      >
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          className="object-cover object-[55%_35%] opacity-90"
          sizes="100vw"
        />
      </motion.div>

      <div
        className="absolute inset-0 bg-gradient-to-b from-[#9fd6ec]/70 via-[#c8ebf7]/45 to-[#eaf6fb]"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_40%,rgba(255,255,255,0.35)_0%,transparent_70%)]"
        aria-hidden
      />

      <div className="relative z-10 w-full max-w-3xl px-5 sm:px-8 pt-32 pb-36">
        <div className="cinematic-panel text-center mx-auto px-6 sm:px-10 py-10 sm:py-12">
          <AnimateIn>
            <span className="cinematic-eyebrow mb-6 inline-block">
              Aug 30, 2026 · Instructional Center · 9 AM–6 PM
            </span>
          </AnimateIn>

          <AnimateIn delay={0.08}>
            <h1 className="font-extrabold text-4xl sm:text-5xl md:text-[3.4rem] text-adventure-ink leading-[1.05] mb-5 tracking-tight">
              DreamHacks
              <span className="block text-adventure-ocean-deep mt-2 text-[0.85em] font-bold">
                Your island adventure starts here
              </span>
            </h1>
          </AnimateIn>

          <AnimateIn delay={0.16}>
            <p className="text-adventure-muted text-base sm:text-lg max-w-lg mx-auto leading-relaxed mb-8 font-semibold">
              A free hackathon at Georgia Tech built by high schoolers, for high schoolers across
              Georgia. Code, create, and explore — about 150 spots.
            </p>
          </AnimateIn>

          <AnimateIn delay={0.24}>
            <div className="inline-flex items-center justify-center gap-2 sm:gap-4 mb-8 px-5 sm:px-6 py-4 rounded-2xl bg-white/80 border border-adventure-ocean/10 shadow-sm">
              <CountdownUnit value={countdown.days} label="Days" />
              <span className="text-adventure-ocean/40 font-light text-lg pb-4">:</span>
              <CountdownUnit value={countdown.hours} label="Hours" />
              <span className="text-adventure-ocean/40 font-light text-lg pb-4">:</span>
              <CountdownUnit value={countdown.minutes} label="Mins" />
              <span className="text-adventure-ocean/40 font-light text-lg pb-4 hidden sm:inline">:</span>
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
                Register on MLH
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-adventure-ocean-deep/60 hover:text-adventure-ocean-deep transition-colors"
        aria-label="Scroll to map"
      >
        <span className="text-[10px] uppercase tracking-[0.22em] font-extrabold">Scroll</span>
        <ChevronDown size={22} className="animate-bounce" />
      </a>
    </section>
  );
}
