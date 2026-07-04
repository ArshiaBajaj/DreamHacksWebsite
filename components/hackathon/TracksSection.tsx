"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Bookmark } from "lucide-react";
import { TRACK_ZONES } from "./site-data";
import AnimateIn, { StaggerChildren, StaggerItem } from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

const ARCHIPELAGO_POSITIONS = [
  { left: "8%", top: "55%", rotate: -4 },
  { left: "28%", top: "28%", rotate: 2 },
  { left: "50%", top: "18%", rotate: -2 },
  { left: "72%", top: "32%", rotate: 3 },
  { left: "88%", top: "58%", rotate: -3 },
];

export default function TracksSection() {
  return (
    <section id="tracks" className="py-20 md:py-28 bg-adventure-sky">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <SectionHeading
            label="Archipelago"
            title={
              <>
                Pick Your <span className="text-adventure-ocean italic">Island Zone</span>
              </>
            }
            description="Five zones across the archipelago — custom track icons coming soon. Bookmark your favorites!"
          />
        </AnimateIn>

        <div className="hidden lg:block relative h-[480px] mb-8">
          <svg className="absolute inset-0 w-full h-full" aria-hidden>
            <path
              d="M 80 380 Q 200 200 400 150 Q 600 100 800 180 Q 950 240 1050 350"
              fill="none"
              stroke="rgba(0,180,216,0.25)"
              strokeWidth="3"
              strokeDasharray="8 6"
            />
          </svg>

          {TRACK_ZONES.map((track, i) => {
            const pos = ARCHIPELAGO_POSITIONS[i];
            return (
              <motion.div
                key={track.title}
                className="absolute w-[200px]"
                style={{
                  left: pos.left,
                  top: pos.top,
                  transform: `translate(-50%, -50%) rotate(${pos.rotate}deg)`,
                }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <TrackCard track={track} compact />
              </motion.div>
            );
          })}
        </div>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:hidden">
          {TRACK_ZONES.map((track) => (
            <StaggerItem key={track.title}>
              <TrackCard track={track} />
            </StaggerItem>
          ))}
        </StaggerChildren>
      </div>
    </section>
  );
}

function TrackCard({
  track,
  compact = false,
}: {
  track: (typeof TRACK_ZONES)[number];
  compact?: boolean;
}) {
  const [saved, setSaved] = useState(false);
  const Icon = track.icon;

  return (
    <motion.article
      className="adventure-card group overflow-hidden"
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden ${compact ? "h-28" : "h-36"}`}
        style={{
          background: track.iconSrc
            ? undefined
            : `linear-gradient(145deg, ${track.color}18 0%, ${track.color}35 100%)`,
        }}
      >
        {track.iconSrc ? (
          <>
            <Image
              src={track.iconSrc}
              alt=""
              fill
              className="object-cover object-center"
              sizes="200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-adventure-ink/50 to-transparent" />
          </>
        ) : (
          <div
            className={`rounded-2xl flex items-center justify-center bg-white/80 shadow-card ${
              compact ? "w-14 h-14" : "w-16 h-16"
            }`}
          >
            <Icon size={compact ? 28 : 32} style={{ color: track.color }} />
          </div>
        )}
        <button
          type="button"
          onClick={() => setSaved((s) => !s)}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
            saved
              ? "bg-adventure-sun text-adventure-ink shadow-md"
              : "bg-white/90 text-adventure-muted hover:text-adventure-ocean"
          }`}
          aria-label={saved ? "Unsave track" : "Save track"}
        >
          <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
        </button>
        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-bold text-adventure-palm uppercase tracking-wide">
          {track.level}
        </span>
      </div>
      <div className={compact ? "p-4" : "p-5"}>
        <p className="text-xs font-semibold uppercase tracking-wider text-adventure-muted mb-1">
          {track.zone}
        </p>
        <h3 className={`font-serif font-bold text-adventure-ink mb-1 ${compact ? "text-sm" : ""}`}>
          {track.title}
        </h3>
        <p className={`text-adventure-muted leading-relaxed ${compact ? "text-xs" : "text-sm"}`}>
          {track.description}
        </p>
      </div>
    </motion.article>
  );
}
