"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EXPEDITION_SCHEDULE } from "./site-data";
import { ScheduleIcon } from "./icons/IslandIcons";
import AnimateIn from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

const PHASE_LABEL: Record<string, string> = {
  kickoff: "Set sail",
  build: "Build",
  fuel: "Refuel",
  finale: "Harbor",
};

const PHASE_TINT: Record<string, string> = {
  kickoff: "from-adventure-sun/20 to-transparent",
  build: "from-adventure-ocean/15 to-transparent",
  fuel: "from-adventure-palm/15 to-transparent",
  finale: "from-[#FF6B6B]/15 to-transparent",
};

export default function ExpeditionSchedule() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const beamRotate = useTransform(scrollYProgress, [0.2, 0.8], [-28, 48]);

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      const cardWidth = 292;
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.min(idx, EXPEDITION_SCHEDULE.length - 1));
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="schedule"
      ref={sectionRef}
      className="py-20 md:py-28 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-adventure-sky via-white to-adventure-sand/40"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 top-0 h-40 opacity-40 ocean-wave-bg pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute -right-24 top-24 w-72 h-72 rounded-full bg-adventure-ocean/10 blur-3xl pointer-events-none"
        aria-hidden
      />
      <div
        className="absolute -left-16 bottom-20 w-64 h-64 rounded-full bg-adventure-sun/15 blur-3xl pointer-events-none"
        aria-hidden
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <AnimateIn>
          <div className="flex items-end justify-between gap-4 mb-4">
            <SectionHeading
              label="Captain's Log"
              title={
                <>
                  Tentative <span className="text-adventure-ocean">Schedule</span>
                </>
              }
              description="One day at Georgia Tech — from kickoff to awards. Times may shift slightly as we finalize workshops."
            />
            <div className="hidden sm:flex gap-2 shrink-0 mb-12">
              <button
                type="button"
                onClick={() => scroll(-1)}
                className="w-10 h-10 rounded-full border-2 border-adventure-ocean/20 bg-white/80 backdrop-blur flex items-center justify-center text-adventure-ocean hover:bg-adventure-ocean/10 transition-colors"
                aria-label="Previous"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                className="w-10 h-10 rounded-full border-2 border-adventure-ocean/20 bg-white/80 backdrop-blur flex items-center justify-center text-adventure-ocean hover:bg-adventure-ocean/10 transition-colors"
                aria-label="Next"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </AnimateIn>

        <AnimateIn delay={0.1}>
          <div className="flex flex-wrap items-center gap-3 mb-10">
            <span className="adventure-pill">Sunday · Aug 30, 2026</span>
            <span className="adventure-pill">9:00 AM – 6:00 PM</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-adventure-muted">
              Subject to change
            </span>
          </div>
        </AnimateIn>

        {/* Desktop vertical timeline */}
        <div className="hidden lg:grid grid-cols-[auto_1fr] gap-10 items-start">
          <div className="sticky top-28 flex flex-col items-center w-28">
            <svg viewBox="0 0 80 120" className="w-20 h-28 drop-shadow-sm" aria-hidden>
              <rect x="34" y="50" width="12" height="60" fill="#E8E0D4" stroke="#6B4423" />
              <path d="M20 50 L40 10 L60 50 Z" fill="#FFF8F0" stroke="#CCC" />
              <rect x="36" y="30" width="8" height="12" fill="#FFB703" opacity="0.9" />
              <rect x="30" y="108" width="20" height="6" rx="2" fill="#8B5E3C" />
            </svg>
            <motion.div
              className="absolute top-8 left-1/2 w-36 h-1.5 rounded-full bg-gradient-to-r from-adventure-sun via-adventure-sun/60 to-transparent"
              style={{ rotate: beamRotate, transformOrigin: "left center" }}
            />
            <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-adventure-muted text-center leading-relaxed">
              Lighthouse
              <br />
              Log
            </p>
          </div>

          <ol className="relative space-y-0">
            <div
              className="absolute left-[15px] top-3 bottom-3 w-px bg-gradient-to-b from-adventure-ocean via-adventure-ocean/40 to-adventure-sun"
              aria-hidden
            />
            {EXPEDITION_SCHEDULE.map((stop, i) => {
              const phase = stop.phase ?? "build";
              return (
                <motion.li
                  key={`${stop.time}-${stop.title}`}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ delay: i * 0.04, duration: 0.45 }}
                  className="relative pl-12 pb-8 last:pb-0 group"
                >
                  <span
                    className="absolute left-0 top-5 w-[31px] h-[31px] rounded-full border-2 border-white bg-gradient-to-br from-adventure-ocean to-adventure-ocean-deep shadow-adventure flex items-center justify-center text-[10px] font-bold text-white z-10"
                    aria-hidden
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div
                    className={`captains-log rounded-2xl p-5 md:p-6 relative overflow-hidden transition-shadow duration-300 group-hover:shadow-adventure`}
                  >
                    <div
                      className={`absolute inset-y-0 left-0 w-24 bg-gradient-to-r ${PHASE_TINT[phase]} pointer-events-none`}
                      aria-hidden
                    />
                    <div className="relative flex items-start gap-4">
                      <div className="shrink-0 mt-0.5">
                        <ScheduleIcon name={stop.icon} size={36} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <p className="text-xs font-bold uppercase tracking-wider text-adventure-ocean">
                            {stop.time}
                          </p>
                          <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-adventure-muted/80 px-2 py-0.5 rounded-full bg-adventure-ocean/5 border border-adventure-ocean/10">
                            {PHASE_LABEL[phase]}
                          </span>
                        </div>
                        <h3 className="font-serif font-bold text-lg text-adventure-ink leading-snug">
                          {stop.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Mobile / tablet horizontal log */}
        <div className="lg:hidden flex gap-5">
          <div className="hidden md:flex flex-col items-center shrink-0 w-20 relative pt-2">
            <svg viewBox="0 0 80 120" className="w-16 h-24" aria-hidden>
              <rect x="34" y="50" width="12" height="60" fill="#E8E0D4" stroke="#6B4423" />
              <path d="M20 50 L40 10 L60 50 Z" fill="#FFF8F0" stroke="#CCC" />
              <rect x="36" y="30" width="8" height="12" fill="#FFB703" opacity="0.8" />
              <rect x="30" y="108" width="20" height="6" rx="2" fill="#8B5E3C" />
            </svg>
            <motion.div
              className="absolute top-6 left-1/2 origin-bottom w-28 h-1 bg-gradient-to-r from-adventure-sun/80 to-transparent rounded-full"
              animate={{ rotate: -30 + activeIndex * 10 }}
              transition={{ type: "spring", stiffness: 120 }}
              style={{ transformOrigin: "left center" }}
            />
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory flex-1"
          >
            {EXPEDITION_SCHEDULE.map((stop, i) => {
              const phase = stop.phase ?? "build";
              return (
                <motion.div
                  key={`${stop.time}-${stop.title}`}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={`snap-start shrink-0 w-[276px] captains-log rounded-2xl p-6 flex flex-col relative overflow-hidden transition-all duration-300 ${
                    activeIndex === i
                      ? "ring-2 ring-adventure-sun shadow-adventure scale-[1.02]"
                      : "opacity-85"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${PHASE_TINT[phase]} opacity-80 pointer-events-none`}
                    aria-hidden
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between mb-3">
                      <ScheduleIcon name={stop.icon} size={32} />
                      <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-adventure-muted">
                        {PHASE_LABEL[phase]}
                      </span>
                    </div>
                    <p className="text-xs font-bold uppercase tracking-wider text-adventure-ocean mb-2">
                      {stop.time}
                    </p>
                    <h3 className="font-serif font-bold text-adventure-ink leading-snug">
                      {stop.title}
                    </h3>
                    {i < EXPEDITION_SCHEDULE.length - 1 && (
                      <div className="mt-5 flex items-center gap-2 text-adventure-muted text-xs">
                        <span className="flex-1 h-px bg-adventure-ocean/20" />
                        →
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="lg:hidden flex justify-center gap-1.5 mt-4">
          {EXPEDITION_SCHEDULE.map((stop, i) => (
            <button
              key={`dot-${stop.time}`}
              type="button"
              aria-label={`Go to ${stop.title}`}
              onClick={() =>
                scrollRef.current?.scrollTo({ left: i * 292, behavior: "smooth" })
              }
              className={`h-1.5 rounded-full transition-all duration-300 ${
                activeIndex === i
                  ? "w-6 bg-adventure-ocean"
                  : "w-1.5 bg-adventure-ocean/25"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
