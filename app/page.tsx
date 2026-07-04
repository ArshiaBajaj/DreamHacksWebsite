"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Anchor,
  Brain,
  ChevronDown,
  Instagram,
  Leaf,
  Linkedin,
  Mail,
  MapPin,
  Network,
  Palette,
  Phone,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ─── Data ──────────────────────────────────────────────────── */

interface Track {
  title: string;
  subtitle: string;
  description: string;
  icon: LucideIcon;
}

const TRACKS: Track[] = [
  {
    title: "The Castaway Track",
    subtitle: "Sustainability & Impact",
    description:
      "Build green technology, climate resilience tools, and hardware projects with real-world impact.",
    icon: Leaf,
  },
  {
    title: "Oracle of the Deep",
    subtitle: "AI & Data Science",
    description:
      "Dive into machine learning, LLMs, and intelligent systems that uncover hidden patterns.",
    icon: Brain,
  },
  {
    title: "Archipelago Network",
    subtitle: "Connectivity & FinTech",
    description:
      "Navigate Web3, cybersecurity, decentralized systems, and secure digital marketplaces.",
    icon: Network,
  },
  {
    title: "Lighthouse Lab",
    subtitle: "Creative Technology",
    description:
      "Create through UI/UX, gaming, AR/VR, and immersive interactive experiences.",
    icon: Palette,
  },
];

interface FAQItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    question: "Who can participate?",
    answer:
      "DreamHacks is open to all university students — undergraduates and graduates from any school are welcome aboard. Whether you're a first-time hacker who has never written a line of code or a seasoned builder with multiple hackathons under your belt, you belong here. We encourage diversity of backgrounds, majors, and skill levels because the best projects often come from unexpected collaborations. No prior hackathon experience is required, and we'll have mentors on hand to help you every step of the way.",
  },
  {
    question: "When is DreamHacks?",
    answer:
      "DreamHacks will be hosted in late August 2026 at Georgia Tech. The event spans a full weekend of building, workshops, mentorship, and demos. Exact dates, check-in times, and a detailed hour-by-hour schedule will be announced closer to the event. Follow us on social media or check back here so you don't miss any updates as we finalize the voyage itinerary.",
  },
  {
    question: "When does registration open?",
    answer:
      "Registration will open later this summer — we're putting the finishing touches on the application and want to make sure everything is ready before we welcome explorers aboard. When applications go live, we'll announce it on our website and social channels. Spots may fill quickly, so we recommend applying as soon as registration opens. In the meantime, start thinking about project ideas and potential teammates.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Participation is completely free. DreamHacks covers meals throughout the weekend, swag, workspace, Wi-Fi, power, mentorship, workshops, and an unforgettable experience at no cost to you. We believe financial barriers should never stand between a student and the chance to build something incredible. Just bring yourself, your laptop, and your creativity — we'll handle the rest.",
  },
  {
    question: "Do I need a team?",
    answer:
      "Teams of up to four are encouraged, but solo hackers are absolutely welcome. If you don't have a team when you arrive, don't worry — we'll host team formation sessions at the start of the event where you can meet other participants, pitch ideas, and find your crew. Many of the best hackathon projects come from teams that formed on the spot. Whether you arrive with a full squad or fly solo, you'll have plenty of opportunities to connect.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your laptop, charger, and any hardware or peripherals you'd like to hack with. If you plan to stay overnight, pack a sleeping bag, toiletries, and a change of clothes — we have on-site rest areas but you'll want to be comfortable. We provide Wi-Fi, power strips, meals, and plenty of caffeine. Optional but recommended: an idea or two you're excited about, an open mind, and the willingness to learn something new over the weekend.",
  },
  {
    question: "What are the prizes?",
    answer:
      "Grand prize winners will take home brand-new MacBook Neos, along with additional track prizes, sponsor challenge rewards, and special category awards. Each of our four expedition tracks awards prizes to standout projects, and sponsor-hosted challenges offer their own unique loot. Beyond hardware and cash prizes, you'll gain mentorship from industry professionals, portfolio-worthy projects, and connections that can last well beyond the weekend. Click the treasure chest on the homepage for a sneak peek.",
  },
];

const SPONSORS = [
  { name: "Sponsor Slot 1", tier: "gold" },
  { name: "Sponsor Slot 2", tier: "gold" },
  { name: "Sponsor Slot 3", tier: "silver" },
  { name: "Sponsor Slot 4", tier: "silver" },
  { name: "Sponsor Slot 5", tier: "bronze" },
  { name: "Sponsor Slot 6", tier: "bronze" },
];

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Tracks", href: "#tracks" },
  { label: "FAQ", href: "#faq" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Contact", href: "#contact" },
];

/* ─── Animation ───────────────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ─── Brand & Illustrations ───────────────────────────────────── */

const DELTA_NAVY = "#003366";
const DELTA_RED = "#C8102E";
const GT_GOLD = "#B3A369";

function GTLogo({ size = 48, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      aria-label="Georgia Tech"
    >
      <circle cx="40" cy="40" r="38" stroke="#8B6914" strokeWidth="2" fill="none" opacity="0.6" />
      <circle cx="40" cy="40" r="34" stroke={GT_GOLD} strokeWidth="1.5" strokeDasharray="4 3" fill="none" opacity="0.5" />
      <text
        x="40"
        y="50"
        textAnchor="middle"
        fontSize="28"
        fontWeight="bold"
        fontFamily="Georgia, serif"
        fill={GT_GOLD}
        stroke={DELTA_NAVY}
        strokeWidth="1.5"
        paintOrder="stroke"
      >
        GT
      </text>
    </svg>
  );
}

function IslandBee({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size * 1.1}
      viewBox="0 0 60 66"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Captain hat */}
      <path d="M18 14 L30 8 L42 14 L40 18 L20 18 Z" fill={DELTA_NAVY} stroke="#001a33" strokeWidth="0.5" />
      <ellipse cx="30" cy="14" rx="14" ry="3" fill={DELTA_NAVY} />
      <rect x="26" y="10" width="8" height="5" rx="1" fill="#C8102E" />
      {/* Wings */}
      <ellipse cx="18" cy="30" rx="10" ry="6" fill="white" opacity="0.85" stroke="#ccc" strokeWidth="0.5" transform="rotate(-20 18 30)" />
      <ellipse cx="42" cy="30" rx="10" ry="6" fill="white" opacity="0.85" stroke="#ccc" strokeWidth="0.5" transform="rotate(20 42 30)" />
      {/* Head */}
      <ellipse cx="30" cy="26" rx="12" ry="10" fill="#F5D04A" stroke="#1a1a1a" strokeWidth="1" />
      {/* Eyes */}
      <ellipse cx="25" cy="25" rx="3" ry="3.5" fill="#1a1a1a" />
      <ellipse cx="35" cy="25" rx="3" ry="3.5" fill="#1a1a1a" />
      <circle cx="26" cy="24" r="1" fill="white" />
      <circle cx="36" cy="24" r="1" fill="white" />
      {/* Smile */}
      <path d="M24 30 Q30 34 36 30" stroke="#1a1a1a" strokeWidth="1" fill="none" strokeLinecap="round" />
      {/* Antennae */}
      <path d="M24 16 Q20 8 16 6" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M36 16 Q40 8 44 6" stroke="#1a1a1a" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <circle cx="16" cy="6" r="2" fill="#1a1a1a" />
      <circle cx="44" cy="6" r="2" fill="#1a1a1a" />
      {/* Body stripes */}
      <ellipse cx="30" cy="40" rx="10" ry="8" fill="#1a1a1a" />
      <rect x="20" y="36" width="20" height="4" fill="#F5D04A" />
      <ellipse cx="30" cy="50" rx="8" ry="7" fill="#1a1a1a" />
      <rect x="22" y="47" width="16" height="3.5" fill="#F5D04A" />
      <ellipse cx="30" cy="58" rx="5" ry="4" fill="#F5D04A" stroke="#1a1a1a" strokeWidth="0.5" />
      {/* Flower lei */}
      <circle cx="20" cy="38" r="2.5" fill="#E91E8C" />
      <circle cx="40" cy="38" r="2.5" fill="#FF6B35" />
      <circle cx="18" cy="44" r="2" fill="#FFD700" />
      <circle cx="42" cy="44" r="2" fill="#4CAF50" />
    </svg>
  );
}

function SailingShip({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 110" fill="none" className={className} aria-hidden="true">
      {/* Water reflection */}
      <ellipse cx="100" cy="108" rx="70" ry="3" fill="rgba(0,51,102,0.2)" />

      {/* Hull */}
      <path
        d="M30 75 Q100 95 170 75 L165 68 Q100 82 35 68 Z"
        fill={DELTA_NAVY}
        stroke="#001a33"
        strokeWidth="1"
      />
      <path
        d="M35 68 Q100 78 165 68 L162 62 Q100 72 38 62 Z"
        fill="#C4A574"
        stroke="#8B7355"
        strokeWidth="0.5"
      />
      {/* Portholes */}
      {[55, 75, 95, 115, 135].map((x) => (
        <rect key={x} x={x} y="70" width="5" height="4" rx="0.5" fill="#87CEEB" stroke="#5a9ab8" strokeWidth="0.3" />
      ))}

      {/* Deck */}
      <rect x="45" y="60" width="110" height="4" rx="1" fill="#8B7355" />

      {/* Main mast */}
      <rect x="97" y="18" width="4" height="46" fill="#5C3D1E" />
      {/* Fore mast */}
      <rect x="62" y="28" width="3" height="36" fill="#5C3D1E" />
      {/* Mizzen mast */}
      <rect x="138" y="32" width="3" height="32" fill="#5C3D1E" />
      {/* Bowsprit */}
      <line x1="30" y1="62" x2="55" y2="48" stroke="#5C3D1E" strokeWidth="2" />

      {/* Sails - golden */}
      <path d="M60 30 L60 58 L98 58 L98 30 Z" fill="#F5D04A" stroke="#C9921A" strokeWidth="0.5" opacity="0.95" />
      <line x1="65" y1="32" x2="65" y2="56" stroke="#E8B923" strokeWidth="0.3" opacity="0.5" />
      <line x1="75" y1="32" x2="75" y2="56" stroke="#E8B923" strokeWidth="0.3" opacity="0.5" />
      <line x1="85" y1="32" x2="85" y2="56" stroke="#E8B923" strokeWidth="0.3" opacity="0.5" />

      <path d="M100 20 L100 58 L136 58 L136 20 Z" fill="#F5D04A" stroke="#C9921A" strokeWidth="0.5" />
      {/* GT on main sail */}
      <text x="118" y="44" textAnchor="middle" fontSize="14" fontWeight="bold" fontFamily="Georgia, serif" fill={DELTA_NAVY} opacity="0.7">GT</text>
      <line x1="108" y1="24" x2="108" y2="56" stroke="#E8B923" strokeWidth="0.3" opacity="0.5" />
      <line x1="118" y1="24" x2="118" y2="56" stroke="#E8B923" strokeWidth="0.3" opacity="0.5" />
      <line x1="128" y1="24" x2="128" y2="56" stroke="#E8B923" strokeWidth="0.3" opacity="0.5" />

      <path d="M140 34 L140 58 L162 58 L162 34 Z" fill="#F5D04A" stroke="#C9921A" strokeWidth="0.5" opacity="0.9" />

      {/* Jib sail */}
      <path d="M55 48 L55 60 L30 62 L55 48 Z" fill="#FFE082" stroke="#C9921A" strokeWidth="0.5" />

      {/* Rigging */}
      <line x1="30" y1="62" x2="99" y2="20" stroke="#333" strokeWidth="0.4" opacity="0.5" />
      <line x1="55" y1="48" x2="99" y2="20" stroke="#333" strokeWidth="0.4" opacity="0.5" />
      <line x1="99" y1="20" x2="163" y2="34" stroke="#333" strokeWidth="0.4" opacity="0.5" />

      {/* Flags */}
      <path d="M99 18 L99 12 L108 15 Z" fill={DELTA_RED} />
      <path d="M63 28 L63 22 L70 25 Z" fill="#87CEEB" stroke={DELTA_RED} strokeWidth="0.3" />
      <path d="M139 32 L139 26 L146 29 Z" fill="#F5D04A" stroke="#1a1a1a" strokeWidth="0.3" />

      {/* Anchor */}
      <path d="M32 72 L32 78 M28 76 L36 76 M30 78 Q32 82 34 78" stroke="#8A9BA8" strokeWidth="1" fill="none" strokeLinecap="round" />

      {/* Island bee on deck */}
      <g transform="translate(82, 48) scale(0.35)">
        <ellipse cx="30" cy="26" rx="10" ry="8" fill="#F5D04A" stroke="#1a1a1a" strokeWidth="0.8" />
        <ellipse cx="30" cy="42" rx="8" ry="6" fill="#1a1a1a" />
        <rect x="22" y="39" width="16" height="3" fill="#F5D04A" />
        <ellipse cx="15" cy="28" rx="8" ry="4" fill="white" opacity="0.8" transform="rotate(-15 15 28)" />
        <ellipse cx="45" cy="28" rx="8" ry="4" fill="white" opacity="0.8" transform="rotate(15 45 28)" />
      </g>
    </svg>
  );
}

function DeltaTriangle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 20" className={className} aria-hidden="true">
      <path d="M2 18 L12 2 L22 18 Z" fill={DELTA_RED} />
      <path d="M6 16 L12 6 L18 16 Z" fill="white" />
      <path d="M9 14 L12 9 L15 14 Z" fill={DELTA_RED} />
    </svg>
  );
}

/* ─── Decorative Components ───────────────────────────────────── */

function VoyageIntro({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 4200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #FFB347 0%, #87CEEB 35%, #4A90B8 70%, #003366 100%)",
      }}
    >
      {/* Sun */}
      <motion.div
        className="absolute top-[12%] right-[20%] w-16 h-16 rounded-full bg-yellow-200/80 blur-sm"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Animated waves */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute bottom-0 left-0 right-0 h-24 md:h-32"
          style={{
            background: `linear-gradient(180deg, transparent, ${DELTA_NAVY}${40 + i * 20})`,
            borderRadius: "50% 50% 0 0",
          }}
          animate={{ x: [0, 30, 0] }}
          transition={{ duration: 3 + i, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Origin & destination */}
      <div className="absolute bottom-[32%] left-[5%] text-center z-10">
        <p className="text-[10px] uppercase tracking-widest text-white/60 mb-1">Depart</p>
        <p className="text-xl font-bold text-white">ISLD</p>
        <p className="text-[10px] text-white/70">Dream Island</p>
      </div>
      <div className="absolute bottom-[32%] right-[5%] text-center z-10">
        <p className="text-[10px] uppercase tracking-widest text-white/60 mb-1">Arrive</p>
        <p className="text-xl font-bold text-white">ATL</p>
        <p className="text-[10px] text-white/70">Georgia Tech</p>
      </div>

      {/* Sailing ship animation */}
      <motion.div
        className="absolute z-20 w-48 md:w-64"
        initial={{ left: "-15%", bottom: "22%", opacity: 0, scale: 0.7 }}
        animate={{
          left: ["-15%", "20%", "50%", "75%", "88%"],
          bottom: ["22%", "24%", "22%", "25%", "23%"],
          opacity: [0, 1, 1, 1, 1],
          scale: [0.7, 0.9, 1, 1, 0.95],
          rotate: [2, -1, 1, -0.5, 0],
        }}
        transition={{ duration: 3.5, ease: "easeInOut" }}
      >
        <motion.div
          animate={{ y: [0, -4, 0, 3, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <SailingShip className="w-full drop-shadow-2xl" />
        </motion.div>
      </motion.div>

      {/* Wake trail */}
      <motion.div
        className="absolute bottom-[20%] h-1 bg-white/20 rounded-full"
        initial={{ left: "5%", width: "0%" }}
        animate={{ left: ["5%", "15%", "40%", "65%"], width: ["0%", "20%", "35%", "25%"] }}
        transition={{ duration: 3.5, ease: "easeInOut" }}
      />

      {/* Center branding */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="relative z-30 text-center px-6"
      >
        <div className="flex items-center justify-center gap-3 mb-3">
          <GTLogo size={36} />
          <IslandBee size={32} />
        </div>
        <p className="text-xs uppercase tracking-luxury text-white/70 mb-2">Now Embarking</p>
        <h2 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide mb-2">
          DreamHacks
        </h2>
        <p className="text-sm text-white/80">Setting sail for Georgia Tech...</p>
      </motion.div>

      <motion.div
        className="absolute inset-0 bg-white pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 0, 0, 0.5] }}
        transition={{ duration: 3.5, times: [0, 0.75, 0.88, 0.95, 1] }}
      />
    </motion.div>
  );
}

function BoardingPass() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="flex flex-col md:flex-row rounded-lg overflow-hidden shadow-2xl border border-gray-200">
        {/* Main ticket */}
        <div className="flex-1 bg-white">
          {/* Delta red header bar */}
          <div
            className="flex items-center justify-between px-5 py-2.5"
            style={{ background: DELTA_RED }}
          >
            <div className="flex items-center gap-2">
              <DeltaTriangle className="w-5 h-4" />
              <span className="text-white text-xs font-bold uppercase tracking-widest">
                DreamHacks Voyage
              </span>
            </div>
            <span className="text-white/80 text-[10px] uppercase tracking-wider">
              Boarding Pass
            </span>
          </div>

          <div className="p-6 md:p-8">
            {/* FROM / TO */}
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">From</p>
                <p className="text-3xl md:text-4xl font-bold tracking-tight" style={{ color: DELTA_NAVY }}>
                  ISLD
                </p>
                <p className="text-xs text-gray-500 mt-0.5">Dream Island</p>
                <p className="text-[11px] text-gray-400 mt-2">Late August 2026</p>
                <p className="text-[11px] text-gray-400">Departs: TBD</p>
              </div>

              <div className="flex flex-col items-center pt-3 px-2">
                <div className="w-20 h-14 flex items-center justify-center">
                  <SailingShip className="w-full h-full" />
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <div className="w-6 h-px bg-gray-300" />
                  <Anchor size={10} style={{ color: DELTA_NAVY }} />
                  <div className="w-6 h-px bg-gray-300" />
                </div>
                <p className="text-[9px] uppercase tracking-widest text-gray-400 mt-1">DH 2026</p>
              </div>

              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-1">To</p>
                <p className="text-3xl md:text-4xl font-bold tracking-tight" style={{ color: DELTA_NAVY }}>
                  ATL
                </p>
                <p className="text-xs text-gray-500 mt-0.5">Georgia Tech</p>
                <p className="text-[11px] text-gray-400 mt-2">Late August 2026</p>
                <p className="text-[11px] text-gray-400">Arrives: Innovation</p>
              </div>
            </div>

            <div className="h-px bg-gray-200 mb-5" />

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Whether you&apos;re a first-time hacker or a seasoned builder, DreamHacks offers
              mentorship, workshops, amazing prizes including{" "}
              <span className="font-semibold" style={{ color: DELTA_RED }}>MacBook Neos</span>, and
              the chance to turn your wildest ideas into reality alongside talented co-explorers.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Passenger", value: "You!" },
                { label: "Voyage", value: "DH 2026" },
                { label: "Cabin", value: "TBD" },
                { label: "Pier", value: "ISLAND" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-0.5">
                    {item.label}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: DELTA_NAVY }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Perforated divider */}
        <div className="hidden md:flex flex-col items-center justify-center w-5 relative bg-gray-100">
          <div className="absolute -left-2.5 top-0 w-5 h-5 rounded-full bg-black/20" />
          <div
            className="flex-1 w-px my-3"
            style={{
              backgroundImage: `repeating-linear-gradient(180deg, ${DELTA_RED} 0, ${DELTA_RED} 5px, transparent 5px, transparent 10px)`,
            }}
          />
          <div className="absolute -left-2.5 bottom-0 w-5 h-5 rounded-full bg-black/20" />
        </div>

        {/* Stub */}
        <div className="md:w-48 bg-gray-50 p-5 flex flex-col justify-between border-t md:border-t-0 border-gray-200">
          <div>
            <div className="flex items-center justify-between mb-4">
              <DeltaTriangle className="w-4 h-3" />
              <p className="text-[9px] font-bold uppercase tracking-widest text-gray-400">
                Boarding Pass
              </p>
            </div>
            <div className="space-y-2 text-[11px]">
              <div>
                <p className="text-gray-400 uppercase tracking-wider text-[9px]">From</p>
                <p className="font-bold" style={{ color: DELTA_NAVY }}>ISLD</p>
              </div>
              <div>
                <p className="text-gray-400 uppercase tracking-wider text-[9px]">To</p>
                <p className="font-bold" style={{ color: DELTA_NAVY }}>ATL</p>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-dashed border-gray-300">
            <div className="flex items-center justify-center gap-2 mb-3">
              <GTLogo size={28} />
              <IslandBee size={24} />
            </div>
            {/* Barcode */}
            <div className="flex items-end justify-center gap-[2px] h-10 mb-2">
              {[3, 1, 2, 1, 3, 2, 1, 4, 1, 2, 3, 1, 2, 4, 1, 3, 2, 1].map((w, i) => (
                <div
                  key={i}
                  className="bg-gray-800"
                  style={{ width: w, height: `${60 + (i % 3) * 15}%` }}
                />
              ))}
            </div>
            <p className="text-[9px] text-center text-gray-400 uppercase tracking-wider">
              Registration Opens Later
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CoconutTree({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <svg
      viewBox="0 0 80 160"
      fill="none"
      className={`${className ?? ""} ${flip ? "scale-x-[-1]" : ""}`}
      aria-hidden="true"
    >
      <path d="M38 160 Q40 120 40 90" stroke="#5C3D1E" strokeWidth="5" fill="none" strokeLinecap="round" />
      <path d="M40 100 Q25 95 20 80" stroke="#3D6B35" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M40 85 Q55 80 62 65" stroke="#3D6B35" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M40 110 Q30 105 28 92" stroke="#4A7A40" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <ellipse cx="40" cy="38" rx="32" ry="14" fill="#2D5A27" transform="rotate(-20 40 38)" />
      <ellipse cx="40" cy="32" rx="28" ry="12" fill="#3D6B35" transform="rotate(15 40 32)" />
      <ellipse cx="40" cy="28" rx="26" ry="11" fill="#4A7A40" transform="rotate(-5 40 28)" />
      <ellipse cx="40" cy="22" rx="22" ry="10" fill="#2D5A27" transform="rotate(30 40 22)" />
      <ellipse cx="40" cy="18" rx="18" ry="8" fill="#3D6B35" transform="rotate(-25 40 18)" />
      <circle cx="52" cy="42" r="5" fill="#8B6914" />
      <circle cx="58" cy="48" r="4.5" fill="#A67C2E" />
      <circle cx="48" cy="50" r="4" fill="#8B6914" />
    </svg>
  );
}

function TreasureChestIllustration({ open = false }: { open?: boolean }) {
  return (
    <svg
      viewBox="0 0 200 170"
      fill="none"
      className="w-full h-full chest-glow"
      aria-hidden="true"
    >
      {/* Ground shadow */}
      <ellipse cx="100" cy="162" rx="72" ry="8" fill="rgba(0,0,0,0.35)" />

      {/* Scattered coins on ground */}
      <ellipse cx="38" cy="156" rx="7" ry="3" fill="#E8B923" stroke="#C9921A" strokeWidth="0.5" />
      <ellipse cx="162" cy="158" rx="6" ry="2.5" fill="#F5D04A" stroke="#C9921A" strokeWidth="0.5" />
      <ellipse cx="148" cy="152" rx="5" ry="2" fill="#E8B923" stroke="#C9921A" strokeWidth="0.5" />

      {/* Chest body - wooden planks */}
      <rect x="38" y="88" width="124" height="58" rx="3" fill="#6B3A1F" />
      <rect x="38" y="88" width="124" height="58" rx="3" fill="url(#woodGrain)" />
      {/* Plank lines */}
      <line x1="38" y1="102" x2="162" y2="102" stroke="#4A2510" strokeWidth="1" opacity="0.5" />
      <line x1="38" y1="116" x2="162" y2="116" stroke="#4A2510" strokeWidth="1" opacity="0.5" />
      <line x1="38" y1="130" x2="162" y2="130" stroke="#4A2510" strokeWidth="1" opacity="0.5" />

      {/* Metal bands on body */}
      <rect x="36" y="96" width="128" height="7" rx="1" fill="#8A9BA8" stroke="#5C6B78" strokeWidth="0.5" />
      <rect x="36" y="128" width="128" height="7" rx="1" fill="#8A9BA8" stroke="#5C6B78" strokeWidth="0.5" />
      {/* Rivets */}
      {[44, 60, 140, 156].map((x) => (
        <circle key={`r-top-${x}`} cx={x} cy="99.5" r="2" fill="#B8C5D0" stroke="#6B7A87" strokeWidth="0.5" />
      ))}
      {[44, 60, 140, 156].map((x) => (
        <circle key={`r-bot-${x}`} cx={x} cy="131.5" r="2" fill="#B8C5D0" stroke="#6B7A87" strokeWidth="0.5" />
      ))}

      {/* Corner brackets */}
      <path d="M38 88 L38 100 L48 100 L48 88 Z" fill="#7A8B98" stroke="#5C6B78" strokeWidth="0.5" />
      <path d="M162 88 L162 100 L152 100 L152 88 Z" fill="#7A8B98" stroke="#5C6B78" strokeWidth="0.5" />
      <path d="M38 146 L38 146 L48 146 L48 88" fill="none" />
      <path d="M38 136 L38 146 L48 146 L48 136 Z" fill="#7A8B98" stroke="#5C6B78" strokeWidth="0.5" />
      <path d="M162 136 L162 146 L152 146 L152 136 Z" fill="#7A8B98" stroke="#5C6B78" strokeWidth="0.5" />

      {/* Lock plate */}
      <rect x="88" y="108" width="24" height="20" rx="2" fill="#7A8B98" stroke="#5C6B78" strokeWidth="0.5" />
      <rect x="96" y="114" width="8" height="10" rx="1" fill="#4A5560" />
      <circle cx="100" cy="119" r="2" fill="#D4A853" />

      {/* Treasure inside */}
      <ellipse cx="100" cy="100" rx="50" ry="14" fill="#C9921A" />
      <ellipse cx="100" cy="96" rx="46" ry="12" fill="#F5D04A" />
      {/* Coins pile */}
      {[70, 82, 94, 106, 118, 130].map((x, i) => (
        <ellipse
          key={`coin-${x}`}
          cx={x}
          cy={94 - (i % 2)}
          rx="9"
          ry="3.5"
          fill={i % 2 === 0 ? "#F5D04A" : "#E8B923"}
          stroke="#C9921A"
          strokeWidth="0.5"
          className="coin-float"
          style={{ animationDelay: `${i * 0.3}s` }}
        />
      ))}

      {/* Gems inside */}
      <polygon
        points="78,88 82,80 86,88 82,94"
        fill="#E91E8C"
        stroke="#AD1470"
        strokeWidth="0.5"
        className="gem-shimmer"
      />
      <polygon
        points="118,86 124,78 130,86 124,94"
        fill="#2196F3"
        stroke="#1565C0"
        strokeWidth="0.5"
        className="gem-shimmer"
        style={{ animationDelay: "0.5s" }}
      />
      <polygon
        points="100,84 104,76 108,84 104,90"
        fill="#4CAF50"
        stroke="#2E7D32"
        strokeWidth="0.5"
        className="gem-shimmer"
        style={{ animationDelay: "1s" }}
      />

      {/* Pearl necklace */}
      <path
        d="M60 78 Q80 68, 100 72 Q120 68, 140 78"
        stroke="#B3E5FC"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        opacity="0.9"
      />
      {[65, 75, 85, 95, 105, 115, 125, 135].map((x, i) => (
        <circle key={`pearl-${x}`} cx={x} cy={74 + (i % 2) * 2} r="2.5" fill="#E1F5FE" stroke="#81D4FA" strokeWidth="0.5" />
      ))}

      {/* Gold chalice */}
      <path d="M138 82 L142 72 L146 82 L144 90 L140 90 Z" fill="#F5D04A" stroke="#C9921A" strokeWidth="0.5" />
      <ellipse cx="142" cy="72" rx="5" ry="2" fill="#E8B923" />

      {/* Sword hilt */}
      <rect x="54" y="76" width="4" height="14" rx="1" fill="#F5D04A" stroke="#C9921A" strokeWidth="0.5" />
      <rect x="50" y="82" width="12" height="3" rx="1" fill="#C9921A" />
      <circle cx="56" cy="76" r="3" fill="#E8B923" stroke="#C9921A" strokeWidth="0.5" />

      {/* Lid */}
      <motion.g
        animate={open ? { rotate: -55, y: -8, x: -4 } : { rotate: 0, y: 0, x: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "38px 88px" }}
      >
        {/* Lid dome */}
        <path
          d="M38 88 Q100 30, 162 88"
          fill="#7A4520"
          stroke="#4A2510"
          strokeWidth="1"
        />
        <path
          d="M38 88 Q100 30, 162 88"
          fill="url(#woodGrain)"
          opacity="0.8"
        />
        {/* Lid metal band */}
        <path
          d="M42 84 Q100 38, 158 84"
          fill="none"
          stroke="#8A9BA8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M42 84 Q100 38, 158 84"
          fill="none"
          stroke="#B8C5D0"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Lid rivets */}
        {[55, 80, 120, 145].map((x) => {
          const y = 84 - Math.abs(x - 100) * 0.35;
          return (
            <circle key={`lr-${x}`} cx={x} cy={y} r="2" fill="#B8C5D0" stroke="#6B7A87" strokeWidth="0.5" />
          );
        })}
      </motion.g>

      {/* Burst coins when open */}
      {open && (
        <>
          <motion.circle cx="60" cy="60" r="4" fill="#F5D04A" initial={{ opacity: 0, y: 20 }} animate={{ opacity: [0, 1, 0], y: -20 }} transition={{ duration: 0.8 }} />
          <motion.circle cx="140" cy="55" r="3.5" fill="#E8B923" initial={{ opacity: 0, y: 20 }} animate={{ opacity: [0, 1, 0], y: -25 }} transition={{ duration: 0.9, delay: 0.1 }} />
          <motion.circle cx="100" cy="48" r="5" fill="#FFD700" initial={{ opacity: 0, y: 20 }} animate={{ opacity: [0, 1, 0], y: -30 }} transition={{ duration: 1, delay: 0.05 }} />
          <motion.polygon
            points="90,50 93,44 96,50"
            fill="#E91E8C"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0.8], y: -15 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          />
        </>
      )}

      <defs>
        <linearGradient id="woodGrain" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8B5A2B" />
          <stop offset="50%" stopColor="#6B3A1F" />
          <stop offset="100%" stopColor="#5C3018" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function MacBookNeoMockup() {
  const wallpaperBars = [
    "from-pink-400 to-rose-500",
    "from-fuchsia-400 to-pink-500",
    "from-violet-400 to-purple-500",
    "from-cyan-300 to-blue-400",
    "from-pink-300 to-fuchsia-400",
  ];

  return (
    <div className="relative mx-auto w-56 md:w-72">
      {/* Glow behind laptop */}
      <div className="absolute inset-0 -m-8 rounded-full bg-[#d4e157]/30 blur-3xl" />

      {/* Screen lid */}
      <div className="relative rounded-t-xl md:rounded-t-2xl p-[3px] md:p-1 bg-gradient-to-b from-[#c8d84a] to-[#b0c040] shadow-2xl">
        <div className="rounded-t-lg md:rounded-t-xl overflow-hidden bg-black aspect-[16/10] relative">
          {/* Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-14 md:w-20 h-2.5 md:h-3.5 bg-black rounded-b-lg z-10" />

          {/* Wallpaper */}
          <div className="absolute inset-0 bg-[#fce4f0] flex items-end justify-center gap-1.5 md:gap-2 px-3 pb-2">
            {wallpaperBars.map((color, i) => (
              <div
                key={i}
                className={`w-5 md:w-7 rounded-full bg-gradient-to-b ${color}`}
                style={{ height: `${40 + (i % 3) * 12}%` }}
              />
            ))}
          </div>

          {/* Screen glare */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent pointer-events-none" />
        </div>
      </div>

      {/* Hinge */}
      <div className="h-1 md:h-1.5 bg-gradient-to-r from-[#a8b838] via-[#c8d84a] to-[#a8b838]" />

      {/* Keyboard base */}
      <div className="relative rounded-b-xl md:rounded-b-2xl h-3 md:h-4 bg-gradient-to-b from-[#c8d84a] to-[#a8b838] shadow-lg">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 md:w-24 h-1 md:h-1.5 bg-[#b8c840]/60 rounded-b-md" />
      </div>

      {/* Reflection */}
      <div className="absolute -bottom-4 left-4 right-4 h-6 bg-gradient-to-b from-[#d4e157]/20 to-transparent blur-sm rounded-full" />
    </div>
  );
}

function PrizeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Rotating light rays */}
          <motion.div
            className="absolute w-96 h-96 prize-rays rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          {/* Modal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-gold/30 bg-ocean/95 backdrop-blur-xl p-6 md:p-8 text-center shadow-2xl overflow-hidden"
          >
            {/* Sparkle dots */}
            {[
              { top: "10%", left: "15%" },
              { top: "20%", right: "12%" },
              { bottom: "25%", left: "10%" },
              { bottom: "15%", right: "18%" },
            ].map((pos, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full bg-gold"
                style={pos}
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
              />
            ))}

            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors z-10"
              aria-label="Close prize reveal"
            >
              <X size={18} />
            </button>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[10px] uppercase tracking-luxury text-gold mb-2"
            >
              Grand Prize Revealed
            </motion.p>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <MacBookNeoMockup />
            </motion.div>

            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl md:text-3xl font-bold text-white mb-2"
            >
              MacBook Neo
            </motion.h3>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-sm text-white/60 leading-relaxed mb-4"
            >
              Top explorers take home a brand-new MacBook Neo. Plus track prizes,
              sponsor challenges, and more treasure across every route.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/15 border border-gold/30"
            >
              <span className="text-[10px] uppercase tracking-widest text-gold font-semibold">
                Late August 2026
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function ClickablePrizeChest() {
  const [chestOpen, setChestOpen] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    if (!chestOpen) {
      setChestOpen(true);
      setTimeout(() => setShowModal(true), 500);
    } else {
      setShowModal(true);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setChestOpen(false);
  };

  return (
    <>
      <div className="relative">
        <motion.button
          onClick={handleClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className="relative cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 rounded-xl p-3 group"
          aria-label="Click to reveal grand prize"
        >
          {/* Hover glow ring */}
          <motion.div
            className="absolute inset-0 rounded-xl bg-gold/0 group-hover:bg-gold/10 transition-colors duration-300"
            animate={chestOpen ? { boxShadow: "0 0 40px rgba(255,215,0,0.4)" } : {}}
          />

          <motion.div
            className="w-36 h-32 md:w-44 md:h-36 relative"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <TreasureChestIllustration open={chestOpen} />
          </motion.div>

          {!chestOpen && (
            <motion.p
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="text-[10px] uppercase tracking-widest text-gold/80 mt-1 font-medium"
            >
              Tap to reveal prize
            </motion.p>
          )}
        </motion.button>
      </div>

      <PrizeModal open={showModal} onClose={handleCloseModal} />
    </>
  );
}

function ScrollIndicator() {
  return (
    <motion.a
      href="#about"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.8 }}
      className="absolute bottom-8 right-8 md:right-12 z-20 flex items-center gap-4 group"
    >
      <span className="text-[10px] uppercase tracking-luxury text-white/70 group-hover:text-white transition-colors">
        Scroll Down
      </span>
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border border-dashed border-white/40 animate-spin-slow" />
        <div className="absolute inset-1.5 rounded-full border border-dashed border-white/25" />
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-2 bg-white/50 rounded-full"
          animate={{ y: [0, 4, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </div>
    </motion.a>
  );
}

function SocialSidebar() {
  const links = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Mail, href: "mailto:help.dreamhacks@gmail.com", label: "Email" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2, duration: 0.6 }}
      className="absolute bottom-8 left-8 md:left-12 z-20 flex flex-col gap-4"
    >
      {links.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          className="text-white/50 hover:text-white transition-colors duration-300"
        >
          <Icon size={18} strokeWidth={1.5} />
        </a>
      ))}
    </motion.div>
  );
}

function SectionHeader({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="text-center mb-16"
    >
      <p className="text-xs font-medium uppercase tracking-luxury text-gold mb-3">{label}</p>
      <h2 className="text-3xl md:text-5xl font-bold uppercase tracking-wide text-white text-shadow-hero">
        {title}
      </h2>
      {description && (
        <p className="text-white/60 text-sm mt-4 max-w-lg mx-auto leading-relaxed">{description}</p>
      )}
    </motion.div>
  );
}

/* ─── UI Components ─────────────────────────────────────────── */

function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="absolute top-0 left-0 right-0 z-30 flex items-center justify-between px-8 md:px-12 py-8"
    >
      <a href="#home" className="flex items-center gap-3 group">
        <GTLogo size={36} className="group-hover:scale-105 transition-transform duration-300" />
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-[0.15em] text-white uppercase leading-tight">
            DreamHacks
          </span>
          <span className="text-[9px] uppercase tracking-widest text-gold/80">
            GT Island Adventure
          </span>
        </div>
      </a>

      <nav className="hidden lg:flex items-center gap-7">
        {NAV_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="text-[11px] uppercase tracking-luxury text-white/75 hover:text-white transition-colors duration-300"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="#about"
        className="lg:hidden text-[11px] uppercase tracking-luxury text-white/75"
      >
        Menu
      </a>
    </motion.header>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12"
    >
      {/* Coconut trees */}
      <CoconutTree className="absolute left-2 md:left-8 bottom-0 w-16 md:w-24 h-auto opacity-80 pointer-events-none z-10" />
      <CoconutTree flip className="absolute right-2 md:right-8 bottom-0 w-16 md:w-24 h-auto opacity-80 pointer-events-none z-10" />

      <div className="relative z-10 max-w-3xl mx-auto text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <GTLogo size={52} />
          <IslandBee size={44} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 border border-white/20 bg-white/10 backdrop-blur-md"
        >
          <MapPin size={12} className="text-gold" />
          <span className="text-[11px] font-medium uppercase tracking-widest text-white/80">
            Late August 2026 · Georgia Tech
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase leading-[1.05] tracking-wide text-white text-shadow-hero mb-4"
        >
          DreamHacks
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="text-sm md:text-base text-white/80 max-w-md mx-auto leading-relaxed mb-6 font-normal"
        >
          An island-themed hackathon where innovation meets adventure. Build
          something extraordinary, claim your bounty, and uncover tomorrow&apos;s
          greatest ideas.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="text-xs uppercase tracking-widest text-gold/90 mb-8"
        >
          Registration opens later this summer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10"
        >
          <span className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white/15 border border-white/25 text-white/70 text-xs font-semibold uppercase tracking-wide cursor-not-allowed">
            Registration Opens Later
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex justify-center"
        >
          <ClickablePrizeChest />
        </motion.div>
      </div>

      <SocialSidebar />
      <ScrollIndicator />
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="relative py-28 md:py-36 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="About"
          title="Your Boarding Pass"
          description="Delta-style voyage ticket — set sail for DreamHacks at Georgia Tech."
        />
        <BoardingPass />
      </div>
    </section>
  );
}

function TracksSection() {
  return (
    <section id="tracks" className="relative py-28 md:py-36 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Tracks"
          title="Choose Your Path"
          description="Four distinct routes across the island — each a gateway to innovation."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TRACKS.map((track, i) => {
            const Icon = track.icon;
            return (
              <motion.div
                key={track.title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                whileHover={{ y: -4 }}
                className="group relative rounded-xl border border-white/15 bg-white/5 backdrop-blur-md p-8 hover:border-gold/30 transition-all duration-500"
              >
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center bg-gold/10 group-hover:bg-gold/20 transition-colors duration-500">
                    <Icon size={22} className="text-gold" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white uppercase tracking-wide">
                      {track.title}
                    </h3>
                    <p className="text-[10px] uppercase tracking-luxury text-gold/80 mt-0.5">
                      {track.subtitle}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">{track.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-28 md:py-36 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <SectionHeader label="FAQ" title="Common Questions" />

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="rounded-xl border border-white/15 bg-white/5 backdrop-blur-md overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left group"
                aria-expanded={openIndex === i}
              >
                <span className="text-base md:text-lg font-medium text-white/90 group-hover:text-white transition-colors pr-4">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center"
                >
                  <ChevronDown size={18} className="text-white/60" strokeWidth={1.5} />
                </motion.div>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-5 text-sm leading-relaxed text-white/55">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SponsorsSection() {
  const tierStyles = {
    gold: "border-gold/40 bg-gold/10 h-28",
    silver: "border-white/25 bg-white/5 h-24",
    bronze: "border-white/15 bg-white/5 h-20",
  };

  return (
    <section id="sponsors" className="relative py-28 md:py-36 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          label="Sponsors"
          title="Our Partners"
          description="DreamHacks wouldn't be possible without our sponsors. Interested in partnering? Reach out below."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {SPONSORS.map((sponsor, i) => (
            <motion.div
              key={sponsor.name}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              className={`rounded-xl border flex items-center justify-center ${tierStyles[sponsor.tier as keyof typeof tierStyles]}`}
            >
              <div className="text-center px-4">
                <Anchor size={20} className="text-white/20 mx-auto mb-2" strokeWidth={1.5} />
                <p className="text-xs font-medium text-white/40 uppercase tracking-widest">
                  {sponsor.name}
                </p>
                <p className="text-[10px] text-white/25 mt-1 uppercase tracking-wider">
                  Coming Soon
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <a
            href="mailto:help.dreamhacks@gmail.com?subject=Sponsor%20DreamHacks"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gold/30 text-gold text-xs font-semibold uppercase tracking-wide hover:bg-gold/10 transition-colors duration-300"
          >
            <Mail size={14} />
            Become a Sponsor
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-white/10 py-16 px-6 md:px-12"
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex flex-col items-center gap-2 mb-6">
            <div className="flex items-center gap-3">
              <GTLogo size={40} />
              <IslandBee size={36} />
            </div>
            <p className="text-xl font-bold text-white tracking-[0.15em] uppercase">
              DreamHacks
            </p>
            <p className="text-xs text-white/40 mt-1">Georgia Tech · Late August 2026</p>
          </div>

          <p className="text-xs text-white/40 mb-8 tracking-wider">
            &copy; 2026 DreamHacks
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/50">
            <a
              href="tel:+17624990497"
              className="inline-flex items-center gap-2 hover:text-white transition-colors duration-300"
            >
              <Phone size={14} strokeWidth={1.5} />
              (762) 499-0497
            </a>
            <span className="hidden sm:block w-px h-4 bg-white/15" />
            <a
              href="mailto:help.dreamhacks@gmail.com"
              className="inline-flex items-center gap-2 hover:text-white transition-colors duration-300"
            >
              <Mail size={14} strokeWidth={1.5} />
              help.dreamhacks@gmail.com
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

/* ─── Page ────────────────────────────────────────────────────── */

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showIntro && <VoyageIntro onComplete={() => setShowIntro(false)} />}
      </AnimatePresence>

      <div className="fixed inset-0 p-4 md:p-6 lg:p-8">
      <div className="relative w-full h-full inset-frame overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/island-aerial.jpg"
            alt="Aerial view of tropical island"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ocean/30 via-ocean/20 to-ocean/60" />
          <div className="absolute inset-0 bg-black/25" />
        </div>

        <main className="relative z-10 h-full overflow-y-auto overflow-x-hidden scroll-smooth">
          <Header />
          <HeroSection />
          <AboutSection />
          <TracksSection />
          <FAQSection />
          <SponsorsSection />
          <Footer />
        </main>
      </div>
    </div>
    </>
  );
}
