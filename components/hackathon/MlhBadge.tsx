"use client";

import Image from "next/image";
import { MLH_BADGE_SRC } from "./site-data";

/**
 * Official MLH Season Trust Badge — fixed top-right, sized so it
 * never covers nav CTAs (header reserves matching right padding).
 */
export default function MlhBadge() {
  return (
    <a
      id="mlh-trust-badge"
      href="https://mlh.io/seasons/2026/events?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=2026-season&utm_content=white"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Major League Hacking Official 2026 Season"
      className="fixed top-0 right-2 sm:right-3 z-[10000] block w-[56px] sm:w-[68px] md:w-[76px] drop-shadow-md hover:brightness-105 transition-[filter]"
    >
      <Image
        src={MLH_BADGE_SRC}
        alt="MLH Official 2026 Season"
        width={184}
        height={358}
        className="w-full h-auto"
        priority
      />
    </a>
  );
}
