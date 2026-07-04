"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const STATS = [
  { value: 48, suffix: "hr", label: "Expedition" },
  { value: 100, suffix: "%", label: "Free" },
  { value: 5, suffix: "", label: "Island Zones" },
  { value: 500, suffix: "+", label: "HS Hackers" },
  { value: 25, suffix: "+", label: "Schools" },
  { value: 10, suffix: "k+", label: "In Prizes" },
] as const;

function AnimatedStat({ value, suffix, label }: (typeof STATS)[number]) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - t) ** 4;
      setDisplay(Math.round(value * eased));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-center px-4 sm:px-6 py-2">
      <p className="font-serif font-bold text-2xl sm:text-3xl text-adventure-ink tabular-nums tracking-tight">
        {display}
        {suffix}
      </p>
      <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] text-adventure-muted mt-1.5">
        {label}
      </p>
    </div>
  );
}

export default function StatsBanner() {
  return (
    <section className="relative py-12 md:py-14 bg-white border-b border-adventure-ocean/[0.06]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4"
        >
          {STATS.map((stat) => (
            <AnimatedStat key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
