"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ISLAND_ZONES, type MapZone } from "../site-data";
import { ZoneIcon, type ZoneIconKey } from "../icons/IslandIcons";
import AnimateIn from "../ui/AnimateIn";
import SectionHeading from "../ui/SectionHeading";
import { HiddenTreasure } from "../voyage/TreasureEasterEgg";

export default function IllustratedIslandMap() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="map" className="py-20 md:py-28 bg-adventure-sand relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <SectionHeading
            label="Island Map"
            title={
              <>
                Chart Your{" "}
                <span className="text-adventure-ocean font-serif italic">Expedition</span>
              </>
            }
            description="Tap a zone on the illustrated chart to jump to that part of the island."
            align="center"
          />
        </AnimateIn>

        <div className="relative aspect-[16/10] md:aspect-[2/1] rounded-3xl overflow-hidden shadow-adventure border-4 border-[#E8DCC8] parchment-texture">
          <svg viewBox="0 0 800 500" className="absolute inset-0 w-full h-full" aria-label="DreamHacks island map">
            <defs>
              <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#87CEEB" />
                <stop offset="100%" stopColor="#00B4D8" />
              </linearGradient>
              <linearGradient id="sand" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFF8F0" />
                <stop offset="100%" stopColor="#F5E6D3" />
              </linearGradient>
              <filter id="map-shadow">
                <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.2" />
              </filter>
            </defs>

            <rect width="800" height="500" fill="url(#sea)" />
            <path
              d="M0 380 Q200 360 400 370 T800 360 L800 500 L0 500 Z"
              fill="rgba(0,119,182,0.2)"
            />

            <g filter="url(#map-shadow)">
              <path
                d="M80 320 Q120 200 220 180 Q320 160 400 200 Q480 140 580 170 Q680 200 720 280 Q740 340 680 380 Q500 420 300 400 Q120 390 80 320 Z"
                fill="url(#sand)"
                stroke="#C4A882"
                strokeWidth="2"
              />
              <path
                d="M200 280 Q280 240 380 260 Q480 220 560 270"
                fill="none"
                stroke="#2D6A4F"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.4"
              />
              <ellipse cx="520" cy="220" rx="35" ry="25" fill="#2D6A4F" opacity="0.5" />
              <ellipse cx="180" cy="250" rx="25" ry="18" fill="#2D6A4F" opacity="0.4" />
            </g>

            <path
              d="M100 350 Q400 330 700 350"
              fill="none"
              stroke="#8B5E3C"
              strokeWidth="2"
              strokeDasharray="6 4"
              opacity="0.5"
            />

            {[
              [120, 340],
              [280, 300],
              [400, 240],
              [560, 210],
              [660, 290],
              [480, 330],
            ].map(([x, y], i) => (
              <motion.circle
                key={i}
                cx={x}
                cy={y}
                r="4"
                fill="#FFB703"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
              />
            ))}
          </svg>

          <HiddenTreasure id="shell-map" className="top-[35%] left-[48%]" />

          {ISLAND_ZONES.map((zone, i) => (
            <MapPin
              key={zone.id}
              zone={zone}
              index={i}
              active={active}
              onHover={setActive}
            />
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {ISLAND_ZONES.map((zone) => (
            <a
              key={zone.id}
              href={zone.href}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-adventure-ocean/20 text-sm font-medium text-adventure-ink hover:border-adventure-ocean hover:shadow-card transition-all"
            >
              <ZoneIcon name={zone.iconKey} size={20} />
              {zone.description}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function MapPin({
  zone,
  index,
  active,
  onHover,
}: {
  zone: MapZone;
  index: number;
  active: string | null;
  onHover: (id: string | null) => void;
}) {
  return (
    <motion.a
      href={zone.href}
      className="absolute z-10"
      style={{ left: zone.x, top: zone.y, transform: "translate(-50%, -50%)" }}
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.15 + index * 0.08, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.15 }}
      onHoverStart={() => onHover(zone.id)}
      onHoverEnd={() => onHover(null)}
    >
      <div className={`flex flex-col items-center transition-all ${active === zone.id ? "scale-110" : ""}`}>
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white shadow-adventure flex items-center justify-center border-2 border-adventure-ocean/30">
          <ZoneIcon name={zone.iconKey} size={28} />
        </div>
        <span className="mt-1.5 px-2 py-0.5 rounded-full bg-white/95 text-[10px] sm:text-xs font-bold text-adventure-ink shadow-sm whitespace-nowrap font-serif">
          {zone.label}
        </span>
      </div>
    </motion.a>
  );
}
