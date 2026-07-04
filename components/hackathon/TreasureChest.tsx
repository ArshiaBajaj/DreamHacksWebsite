"use client";

import { motion } from "framer-motion";

interface TreasureChestProps {
  open: boolean;
  size?: number;
  onClick?: () => void;
}

export default function TreasureChest({ open, size = 120, onClick }: TreasureChestProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="relative focus:outline-none"
      aria-expanded={open}
      style={{ width: size, height: size }}
    >
      <svg viewBox="0 0 120 100" width={size} height={size * 0.83} className="drop-shadow-xl">
        {open && (
          <motion.ellipse
            cx="60"
            cy="30"
            rx="40"
            ry="20"
            fill="url(#glow)"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
        <rect x="20" y="55" width="80" height="35" rx="4" fill="#8B5E3C" stroke="#6B4423" strokeWidth="2" />
        <rect x="20" y="55" width="80" height="8" fill="#6B4423" />
        <rect x="54" y="55" width="12" height="35" fill="#FFB703" />
        <motion.g
          animate={open ? { rotate: -110 } : { rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          style={{ transformOrigin: "20px 55px" }}
        >
          <path d="M20 55 L20 35 Q60 10 100 35 L100 55 Z" fill="#A0714F" stroke="#6B4423" strokeWidth="2" />
          <path d="M20 55 Q60 30 100 55" fill="none" stroke="#6B4423" strokeWidth="1.5" />
        </motion.g>
        {open && (
          <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <circle cx="45" cy="40" r="3" fill="#FFD60A" />
            <circle cx="60" cy="32" r="4" fill="#FFB703" />
            <circle cx="75" cy="38" r="3" fill="#FFD60A" />
          </motion.g>
        )}
        <defs>
          <radialGradient id="glow">
            <stop offset="0%" stopColor="#FFD60A" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFD60A" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      {!open && (
        <motion.span
          className="absolute -top-1 -right-1 text-adventure-sun"
          animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          ✦
        </motion.span>
      )}
    </button>
  );
}
