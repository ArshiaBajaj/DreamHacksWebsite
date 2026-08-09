"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import TreasureChest from "./TreasureChest";

const HIGHLIGHTS = [
  { label: "Grand Prize", value: "AirPods 4" },
  { label: "Prize Pool", value: "~$1,000" },
  { label: "Also", value: "Track awards & swag" },
];

function AirPodsMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 220" className={className} aria-hidden>
      <defs>
        <linearGradient id="caseGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5f5f7" />
          <stop offset="100%" stopColor="#d2d2d7" />
        </linearGradient>
        <linearGradient id="budGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e8e8ed" />
        </linearGradient>
      </defs>
      {/* Case */}
      <rect x="78" y="88" width="124" height="108" rx="36" fill="url(#caseGrad)" stroke="#c7c7cc" strokeWidth="2" />
      <rect x="78" y="88" width="124" height="42" rx="28" fill="#ebebef" stroke="#c7c7cc" strokeWidth="2" />
      <rect x="130" y="104" width="20" height="6" rx="3" fill="#aeaeb2" />
      {/* Left bud */}
      <g transform="translate(46,28)">
        <path
          d="M28 18c14 0 26 12 26 28v52c0 10-8 18-18 18s-18-8-18-18V58c0-8-4-14-10-14-8 0-14 8-14 18"
          fill="url(#budGrad)"
          stroke="#c7c7cc"
          strokeWidth="2"
        />
        <ellipse cx="40" cy="38" rx="14" ry="16" fill="#1d1d1f" opacity="0.08" />
        <circle cx="40" cy="36" r="5" fill="#1d1d1f" opacity="0.2" />
      </g>
      {/* Right bud */}
      <g transform="translate(162,28)">
        <path
          d="M44 18c-14 0-26 12-26 28v52c0 10 8 18 18 18s18-8 18-18V58c0-8 4-14 10-14 8 0 14 8 14 18"
          fill="url(#budGrad)"
          stroke="#c7c7cc"
          strokeWidth="2"
        />
        <ellipse cx="32" cy="38" rx="14" ry="16" fill="#1d1d1f" opacity="0.08" />
        <circle cx="32" cy="36" r="5" fill="#1d1d1f" opacity="0.2" />
      </g>
    </svg>
  );
}

export default function TreasurePrizesSection() {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="prizes"
      className="relative py-24 md:py-32 overflow-hidden bg-gradient-to-b from-[#eaf6fb] via-white to-[#f5f5f7]"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(255,255,255,0.95)_0%,transparent_60%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 w-[min(90vw,720px)] h-[420px] rounded-full bg-white/80 blur-3xl"
        aria-hidden
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[12px] sm:text-[13px] font-extrabold tracking-[0.12em] uppercase text-adventure-muted mb-4"
        >
          Grand Prize
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="font-extrabold text-[clamp(2.6rem,8vw,4.75rem)] tracking-tight text-adventure-ink leading-[1.05] mb-3"
        >
          AirPods&nbsp;4.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-[clamp(1.2rem,3.2vw,1.85rem)] font-bold tracking-tight text-adventure-muted mb-10"
        >
          Sound that wins.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="max-w-xl mx-auto text-[16px] sm:text-[18px] leading-relaxed text-adventure-muted font-semibold mb-14"
        >
          Tap the chest. Apple AirPods (4th generation) rise for grand prize winners —
          wireless, clear, and ready for the next build session.
        </motion.p>

        <div className="relative mx-auto max-w-3xl">
          <div className="relative min-h-[320px] sm:min-h-[400px] flex flex-col items-center justify-end pb-2">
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
                    className="relative w-[min(80vw,360px)]"
                    animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <div
                      className="absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 w-[70%] h-[55%] rounded-full bg-[#d2d2d7]/50 blur-3xl"
                      aria-hidden
                    />
                    <AirPodsMark className="relative w-full h-auto drop-shadow-[0_28px_60px_rgba(0,0,0,0.14)]" />
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="mt-4 text-[13px] font-bold tracking-wide text-adventure-muted"
                  >
                    Apple AirPods · 4th Generation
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
                  <p className="text-[15px] text-adventure-muted font-bold tracking-tight">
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
            className="mt-5 inline-flex items-center gap-2 text-[15px] font-extrabold text-adventure-ocean hover:underline underline-offset-4"
          >
            {open ? "Close chest" : "Open the chest"}
            <span aria-hidden>{open ? "↑" : "↓"}</span>
          </button>
        </div>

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
                  className="rounded-[28px] bg-white px-6 py-7 text-left shadow-[0_8px_28px_rgba(0,90,140,0.06)] border border-adventure-ocean/10"
                >
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.12em] text-adventure-muted mb-2">
                    {item.label}
                  </p>
                  <p className="text-[22px] sm:text-[24px] font-extrabold tracking-tight text-adventure-ink leading-snug">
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
          className="mt-12 text-[13px] text-adventure-muted max-w-md mx-auto leading-relaxed font-semibold"
        >
          Top teams ship home with AirPods 4. Everyone who builds walks away with track awards,
          sponsor challenges, and swag.
        </motion.p>
      </div>
    </section>
  );
}
