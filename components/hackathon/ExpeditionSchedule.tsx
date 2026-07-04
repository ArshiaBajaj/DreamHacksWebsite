"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EXPEDITION_SCHEDULE } from "./site-data";
import { ScheduleIcon } from "./icons/IslandIcons";
import AnimateIn from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

export default function ExpeditionSchedule() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      const cardWidth = 276;
      const idx = Math.round(el.scrollLeft / cardWidth);
      setActiveIndex(Math.min(idx, EXPEDITION_SCHEDULE.length - 1));
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="schedule" className="py-20 md:py-28 bg-white overflow-hidden relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <div className="flex items-end justify-between gap-4 mb-10">
            <SectionHeading
              label="Captain's Log"
              title={
                <>
                  Lighthouse <span className="text-adventure-ocean">Timeline</span>
                </>
              }
              description="Scroll the expedition log — the lighthouse beam marks your current stop."
            />
            <div className="hidden sm:flex gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scroll(-1)}
                className="w-10 h-10 rounded-full border-2 border-adventure-ocean/20 flex items-center justify-center text-adventure-ocean hover:bg-adventure-ocean/10"
                aria-label="Previous"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scroll(1)}
                className="w-10 h-10 rounded-full border-2 border-adventure-ocean/20 flex items-center justify-center text-adventure-ocean hover:bg-adventure-ocean/10"
                aria-label="Next"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </AnimateIn>

        <div className="flex gap-6">
          <div className="hidden md:flex flex-col items-center shrink-0 w-24 relative">
            <svg viewBox="0 0 80 120" className="w-20 h-28" aria-hidden>
              <rect x="34" y="50" width="12" height="60" fill="#E8E0D4" stroke="#6B4423" />
              <path d="M20 50 L40 10 L60 50 Z" fill="#FFF8F0" stroke="#CCC" />
              <rect x="36" y="30" width="8" height="12" fill="#FFB703" opacity="0.8" />
              <rect x="30" y="108" width="20" height="6" rx="2" fill="#8B5E3C" />
            </svg>
            <motion.div
              className="absolute top-8 left-1/2 origin-bottom w-32 h-1 bg-gradient-to-r from-adventure-sun/80 to-transparent rounded-full"
              animate={{ rotate: -30 + activeIndex * 12 }}
              transition={{ type: "spring", stiffness: 120 }}
              style={{ transformOrigin: "left center" }}
            />
          </div>

          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory flex-1"
          >
            {EXPEDITION_SCHEDULE.map((stop, i) => (
              <motion.div
                key={stop.title}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={`snap-start shrink-0 w-[260px] captains-log rounded-2xl p-6 flex flex-col transition-all duration-300 ${
                  activeIndex === i
                    ? "ring-2 ring-adventure-sun shadow-adventure scale-[1.02]"
                    : "opacity-80"
                }`}
              >
                <ScheduleIcon name={stop.icon} size={32} />
                <p className="text-xs font-bold uppercase tracking-wider text-adventure-ocean mb-2">
                  {stop.time}
                </p>
                <h3 className="font-bold text-adventure-ink">{stop.title}</h3>
                {i < EXPEDITION_SCHEDULE.length - 1 && (
                  <div className="mt-auto pt-4 flex items-center gap-2 text-adventure-muted text-xs">
                    <span className="flex-1 h-px bg-adventure-ocean/20" />
                    →
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
