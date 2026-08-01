"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface TradingCardProps {
  name: string;
  role: string;
  subtitle: string;
  initials: string;
  color: string;
  pattern?: boolean;
  expertise?: string;
  photoSrc?: string;
}

export default function TradingCard({
  name,
  role,
  subtitle,
  initials,
  color,
  pattern,
  expertise,
  photoSrc,
}: TradingCardProps) {
  return (
    <motion.div
      className="group relative"
      whileHover={{ y: -8, rotate: -1 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <div className="absolute inset-0 bg-adventure-ink/10 rounded-sm translate-x-1 translate-y-1" />
      <div className="relative bg-[#FFFDF8] p-3 pb-5 shadow-card border border-adventure-ocean/10 rotate-[-0.5deg] group-hover:rotate-0 transition-transform">
        <div
          className="relative aspect-[4/5] rounded-sm overflow-hidden mb-3 flex items-center justify-center"
          style={{
            background: photoSrc
              ? `linear-gradient(160deg, ${color}22 0%, #0f2332 55%, ${color}33 100%)`
              : `linear-gradient(145deg, ${color}33 0%, ${color}88 50%, ${color}44 100%)`,
          }}
        >
          {photoSrc ? (
            <div className="relative z-10 w-[88%] aspect-square rounded-full overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.35)] ring-[3px] ring-white/70 bg-[#1a1a1a]">
              <Image
                src={photoSrc}
                alt={name}
                fill
                className="object-cover object-center scale-[1.22]"
                sizes="(max-width: 768px) 40vw, 180px"
              />
            </div>
          ) : (
            <>
              {pattern && (
                <svg className="absolute inset-0 w-full h-full opacity-20" aria-hidden>
                  <pattern id={`pat-${initials}`} width="12" height="12" patternUnits="userSpaceOnUse">
                    <circle cx="6" cy="6" r="2" fill={color} />
                  </pattern>
                  <rect width="100%" height="100%" fill={`url(#pat-${initials})`} />
                </svg>
              )}
              <span
                className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg border-4 border-white/50"
                style={{ backgroundColor: color }}
              >
                {initials}
              </span>
            </>
          )}
          <div className="absolute bottom-2 left-2 right-2 z-20 px-2 py-1 bg-white/90 rounded text-[9px] font-bold uppercase tracking-wider text-adventure-muted text-center backdrop-blur-sm">
            {role}
          </div>
        </div>
        <h3 className="font-serif font-bold text-adventure-ink text-center">{name}</h3>
        <p className="text-xs text-adventure-ocean font-semibold text-center mt-0.5">{subtitle}</p>
        {expertise && (
          <p className="text-[10px] text-adventure-muted text-center mt-1 leading-snug">{expertise}</p>
        )}
      </div>
    </motion.div>
  );
}
