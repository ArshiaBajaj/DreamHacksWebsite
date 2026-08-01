"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import TreasureChest from "./TreasureChest";

const HIGHLIGHTS = [
  { label: "Grand Prize", value: "MacBook Neo" },
  { label: "Prize Pool", value: "~$1,000" },
  { label: "Also", value: "Track awards & swag" },
];

export default function TreasurePrizesSection() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="prizes"
      className="relative py-24 md:py-32 overflow-hidden bg-[#f5f5f7]"
    >
      {/* Soft Apple-style atmosphere */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(255,255,255,0.9)_0%,transparent_60%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[min(90vw,720px)] h-[420px] rounded-full bg-white/70 blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[12px] sm:text-[13px] font-semibold tracking-[0.08em] uppercase text-[#6e6e73] mb-4"
        >
          Grand Prize
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-serif text-[clamp(2.75rem,8vw,5rem)] font-semibold tracking-tight text-[#1d1d1f] leading-[1.05] mb-3"
        >
          MacBook Neo.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[clamp(1.35rem,3.5vw,2rem)] font-medium tracking-tight text-[#86868b] mb-10"
        >
          Whoosh. Into first place.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="max-w-xl mx-auto text-[17px] sm:text-[19px] leading-relaxed text-[#6e6e73] mb-14"
        >
          Tap the chest. A brand-new Apple MacBook Neo rises for grand prize winners —
          sleek, light, and ready to build what&apos;s next.
        </motion.p>

        {/* Product stage */}
        <div className="relative mx-auto max-w-3xl">
          <div className="relative min-h-[340px] sm:min-h-[420px] flex flex-col items-center justify-end pb-2">
            <AnimatePresence mode="wait">
              {open ? (
                <motion.div
                  key="product"
                  className="absolute inset-x-0 top-0 flex flex-col items-center"
                  initial={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 100, scale: 0.35 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    reduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 60, scale: 0.5 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 18,
                    mass: 0.9,
                  }}
                >
                  <motion.div
                    className="relative w-[min(92vw,560px)]"
                    animate={
                      reduceMotion
                        ? undefined
                        : { y: [0, -8, 0] }
                    }
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div
                      className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-[55%] rounded-full bg-[#d2d2d7]/60 blur-3xl"
                      aria-hidden
                    />
                    <Image
                      src="/macbook-neo.png"
                      alt="Apple MacBook Neo in Silver, Blush, Citrus, and Indigo"
                      width={1024}
                      height={661}
                      className="relative w-full h-auto select-none drop-shadow-[0_40px_80px_rgba(0,0,0,0.18)]"
                      priority
                    />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="mt-6 text-[13px] font-medium tracking-wide text-[#86868b]"
                  >
                    Silver · Blush · Citrus · Indigo
                  </motion.p>
                </motion.div>
              ) : (
                <motion.div
                  key="teaser"
                  className="absolute inset-x-0 top-[12%] flex justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <p className="text-[15px] text-[#86868b] font-medium tracking-tight">
                    Something incredible is inside.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className={`relative z-20 transition-transform duration-500 ${open ? "translate-y-2 scale-95" : ""}`}>
              <TreasureChest open={open} size={148} onClick={() => setOpen((o) => !o)} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="mt-5 inline-flex items-center gap-2 text-[15px] font-medium text-[#0071e3] hover:underline underline-offset-4"
          >
            {open ? "Close chest" : "Open the chest"}
            <span aria-hidden>{open ? "↑" : "↓"}</span>
          </button>
        </div>

        {/* Highlights strip — Apple “Get the highlights” energy */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ delay: 0.2, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5"
            >
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[28px] bg-white px-6 py-7 text-left shadow-[0_2px_24px_rgba(0,0,0,0.04)] border border-black/[0.04]"
                >
                  <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#86868b] mb-2">
                    {item.label}
                  </p>
                  <p className="text-[22px] sm:text-[24px] font-semibold tracking-tight text-[#1d1d1f] leading-snug">
                    {item.value}
                  </p>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-[13px] text-[#86868b] max-w-md mx-auto leading-relaxed"
        >
          Top teams ship home with Neo. Everyone who builds walks away with track awards,
          sponsor challenges, and swag.
        </motion.p>
      </div>
    </section>
  );
}
