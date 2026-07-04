"use client";

import { useVoyage } from "./VoyageContext";

export default function ScrollVoyageBar() {
  const { scrollProgress } = useVoyage();

  if (scrollProgress < 0.02) return null;

  return (
    <div
      className="fixed top-16 left-0 right-0 z-40 h-[2px] bg-transparent pointer-events-none"
      aria-hidden
    >
      <div
        className="h-full bg-gradient-to-r from-adventure-ocean via-adventure-sun to-adventure-ocean transition-[width] duration-150 ease-out"
        style={{ width: `${scrollProgress * 100}%` }}
      />
    </div>
  );
}
