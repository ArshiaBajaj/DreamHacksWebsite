"use client";

import { motion } from "framer-motion";

interface SailboatSvgProps {
  className?: string;
  size?: number;
}

export default function SailboatSvg({ className = "", size = 120 }: SailboatSvgProps) {
  return (
    <motion.svg
      viewBox="0 0 120 100"
      width={size}
      height={size * 0.83}
      className={`drop-shadow-lg ${className}`}
      aria-hidden
      animate={{ rotate: [-2, 2, -2] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
    >
      <ellipse cx="60" cy="88" rx="38" ry="6" fill="rgba(0,119,182,0.2)" />
      <path
        d="M20 75 Q60 68 100 75 L95 82 Q60 76 25 82 Z"
        fill="#8B5E3C"
        stroke="#6B4423"
        strokeWidth="1"
      />
      <rect x="56" y="42" width="8" height="38" rx="2" fill="#6B4423" />
      <path d="M60 42 L60 8 L95 42 Z" fill="#FFF8F0" stroke="#E8E0D4" strokeWidth="1" />
      <path d="M60 50 L60 18 L28 50 Z" fill="#00B4D8" opacity="0.85" />
      <path d="M60 42 L60 8 L95 42 Z" fill="url(#sail-shine)" opacity="0.3" />
      <circle cx="95" cy="42" r="3" fill="#FFB703" />
      <defs>
        <linearGradient id="sail-shine" x1="60" y1="8" x2="95" y2="42">
          <stop offset="0%" stopColor="white" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}
