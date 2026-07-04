"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const CHAPTERS = [
  { id: "home", label: "Harbor", threshold: 0 },
  { id: "map", label: "Chart", threshold: 0.08 },
  { id: "first-voyage", label: "Voyage", threshold: 0.16 },
  { id: "crew", label: "Crew", threshold: 0.24 },
  { id: "tracks", label: "Isles", threshold: 0.32 },
  { id: "mentors", label: "Pier", threshold: 0.4 },
  { id: "schedule", label: "Log", threshold: 0.48 },
  { id: "prizes", label: "Loot", threshold: 0.56 },
  { id: "about", label: "About", threshold: 0.64 },
  { id: "register", label: "Berth", threshold: 0.82 },
  { id: "sunset", label: "Sunset", threshold: 0.92 },
] as const;

export default function VoyageChapters() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      let idx = 0;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        if (progress >= CHAPTERS[i].threshold) {
          idx = i;
          break;
        }
      }
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className="fixed right-3 top-1/2 -translate-y-1/2 z-30 hidden xl:flex flex-col gap-2"
      aria-label="Voyage chapters"
    >
      {CHAPTERS.map((ch, i) => (
        <a
          key={ch.id}
          href={`#${ch.id}`}
          className="group flex items-center gap-2 justify-end"
          title={ch.label}
        >
          <span
            className={`text-[9px] font-bold uppercase tracking-wider transition-opacity ${
              active === i ? "opacity-100 text-adventure-ocean" : "opacity-0 group-hover:opacity-70 text-adventure-muted"
            }`}
          >
            {ch.label}
          </span>
          <motion.span
            className={`block rounded-full transition-colors ${
              active === i ? "w-2.5 h-2.5 bg-adventure-sun" : "w-2 h-2 bg-adventure-ocean/30 group-hover:bg-adventure-ocean/60"
            }`}
            animate={active === i ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </a>
      ))}
    </nav>
  );
}
