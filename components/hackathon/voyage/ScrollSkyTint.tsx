"use client";

import { useVoyage } from "./VoyageContext";

export default function ScrollSkyTint() {
  const { scrollProgress } = useVoyage();

  // Only tint near the bottom (sunset) — no wash-out at the hero
  const sunset = Math.max(0, (scrollProgress - 0.65) * 2.5);

  if (sunset <= 0.02) return null;

  return (
    <div className="fixed inset-0 z-[5] pointer-events-none" aria-hidden>
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background:
            "linear-gradient(180deg, transparent 20%, rgba(255,120,80,0.12) 55%, rgba(255,80,120,0.2) 80%, rgba(80,40,120,0.15) 100%)",
          opacity: Math.min(1, sunset),
        }}
      />
    </div>
  );
}
