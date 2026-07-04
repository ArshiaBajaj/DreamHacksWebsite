"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  Brain,
  Network,
  Palette,
  ChevronDown,
  Compass,
  Mail,
  Phone,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ─── Design Tokens ─────────────────────────────────────────── */

const COLORS = {
  ocean: "#0B1329",
  slate: "#1C2541",
  blue: "#3A86FF",
  gold: "#FFD166",
  coral: "#EF476F",
  emerald: "#2EC4B6",
} as const;

/* ─── Data ──────────────────────────────────────────────────── */

interface Track {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  icon: LucideIcon;
}

const TRACKS: Track[] = [
  {
    title: "The Castaway Track",
    subtitle: "Low-Resource / Sustainability",
    description:
      "Focus on green technology, climate resilience, hardware projects, offline-first applications, and real-world impact.",
    accent: COLORS.gold,
    icon: Leaf,
  },
  {
    title: "Oracle of the Deep",
    subtitle: "AI & Data Science",
    description:
      "Focus on artificial intelligence, machine learning, deep learning, predictive analytics, large language models, and intelligent systems.",
    accent: COLORS.blue,
    icon: Brain,
  },
  {
    title: "Archipelago Network",
    subtitle: "Connectivity & FinTech",
    description:
      "Focus on Web3, cybersecurity, peer-to-peer networking, decentralized applications, distributed systems, digital finance, and secure marketplaces.",
    accent: COLORS.coral,
    icon: Network,
  },
  {
    title: "Lighthouse Laboratory",
    subtitle: "Creative Technology",
    description:
      "Focus on UI/UX, gaming, AR/VR, immersive experiences, creative coding, and interactive design.",
    accent: COLORS.emerald,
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
      "DreamGT is open to all university students — undergraduates and graduates alike. Whether you're a first-time hacker or a seasoned builder, you're welcome aboard the expedition. No prior hackathon experience required.",
  },
  {
    question: "How much does it cost?",
    answer:
      "Participation is completely free. We provide meals, swag, workspace, mentorship, and an unforgettable experience at no cost to you. Just bring your curiosity and creativity.",
  },
  {
    question: "Do I need a team?",
    answer:
      "Teams of up to four are encouraged, but solo explorers are welcome too. We'll host team formation sessions at the start of the event so you can find your crew if you arrive alone.",
  },
  {
    question: "What should I bring?",
    answer:
      "Bring your laptop, charger, any hardware you'd like to hack with, and a sleeping bag if you plan to stay overnight. We'll handle the rest — Wi-Fi, power, food, and an atmosphere charged with innovation.",
  },
  {
    question: "Will there be prizes?",
    answer:
      "Yes. Each track awards prizes to standout projects, plus overall grand prizes, sponsor challenges, and special category awards. Beyond prizes, you'll gain mentorship, portfolio-worthy projects, and connections that last.",
  },
];

/* ─── Animation Variants ────────────────────────────────────── */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ─── Background Components ───────────────────────────────────── */

function FloatingParticle({ index }: { index: number }) {
  const size = 2 + (index % 3);
  const left = `${(index * 7.3 + 5) % 95}%`;
  const top = `${(index * 11.7 + 10) % 85}%`;
  const duration = 4 + (index % 5);
  const delay = index * 0.3;

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        left,
        top,
        background: index % 2 === 0 ? COLORS.blue : COLORS.emerald,
        boxShadow: `0 0 ${size * 3}px ${index % 2 === 0 ? COLORS.blue : COLORS.emerald}`,
      }}
      animate={{
        opacity: [0.2, 0.8, 0.2],
        scale: [1, 1.5, 1],
        y: [0, -15, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}

function DriftingBubble({ index }: { index: number }) {
  const size = 8 + (index % 4) * 6;
  const left = `${(index * 13.7 + 2) % 98}%`;
  const duration = 12 + (index % 6) * 3;
  const delay = index * 1.8;

  return (
    <motion.div
      className="absolute rounded-full pointer-events-none border border-white/10"
      style={{
        width: size,
        height: size,
        left,
        bottom: "-5%",
        background: `radial-gradient(circle at 30% 30%, rgba(255,255,255,0.15), rgba(58,134,255,0.05))`,
        backdropFilter: "blur(2px)",
      }}
      animate={{
        y: [0, "-110vh"],
        x: [0, (index % 2 === 0 ? 1 : -1) * 40, 0],
        opacity: [0, 0.6, 0.6, 0],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base ocean gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 50% 100%, rgba(46,196,182,0.12) 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 20% 80%, rgba(58,134,255,0.15) 0%, transparent 50%),
            radial-gradient(ellipse 50% 50% at 80% 20%, rgba(58,134,255,0.08) 0%, transparent 50%),
            linear-gradient(180deg, #0B1329 0%, #0d1a35 40%, #0a1628 100%)
          `,
        }}
      />

      {/* Animated gradient layer */}
      <motion.div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "linear-gradient(135deg, rgba(58,134,255,0.1), rgba(46,196,182,0.08), rgba(58,134,255,0.12), rgba(239,71,111,0.05))",
          backgroundSize: "400% 400%",
        }}
        animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />

      {/* Radial glow orbs */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[120px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${COLORS.blue}40, transparent 70%)`,
          top: "10%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
        animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[400px] h-[400px] rounded-full blur-[100px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${COLORS.emerald}30, transparent 70%)`,
          bottom: "15%",
          left: "10%",
        }}
        animate={{ opacity: [0.2, 0.5, 0.2], x: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-[350px] h-[350px] rounded-full blur-[90px] pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${COLORS.coral}20, transparent 70%)`,
          top: "30%",
          right: "5%",
        }}
        animate={{ opacity: [0.15, 0.35, 0.15], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Horizon line glow */}
      <div
        className="absolute bottom-[20%] left-0 right-0 h-px pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, ${COLORS.emerald}60, ${COLORS.blue}80, ${COLORS.emerald}60, transparent)`,
          boxShadow: `0 0 40px ${COLORS.emerald}40, 0 0 80px ${COLORS.blue}20`,
        }}
      />

      {/* Particles */}
      {Array.from({ length: 24 }).map((_, i) => (
        <FloatingParticle key={`particle-${i}`} index={i} />
      ))}

      {/* Bubbles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <DriftingBubble key={`bubble-${i}`} index={i} />
      ))}

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

/* ─── UI Components ─────────────────────────────────────────── */

function GlowButton({
  children,
  variant = "primary",
  href,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
}) {
  const isPrimary = variant === "primary";

  return (
    <motion.a
      href={href ?? "#tracks"}
      className="relative inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium tracking-wide transition-colors duration-300 overflow-hidden group"
      style={{
        background: isPrimary
          ? `linear-gradient(135deg, ${COLORS.blue}, ${COLORS.emerald})`
          : "rgba(255,255,255,0.04)",
        color: isPrimary ? "#fff" : "rgba(255,255,255,0.85)",
        border: isPrimary ? "none" : "1px solid rgba(255,255,255,0.12)",
        boxShadow: isPrimary
          ? `0 0 30px ${COLORS.blue}40, 0 4px 20px rgba(0,0,0,0.3)`
          : "0 4px 20px rgba(0,0,0,0.2)",
      }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
    >
      <motion.span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: isPrimary
            ? `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.blue})`
            : "rgba(255,255,255,0.06)",
        }}
      />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.a>
  );
}

function TrackCard({ track, index }: { track: Track; index: number }) {
  const Icon = track.icon;

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
      className="group relative rounded-2xl overflow-hidden"
    >
      {/* Accent strip */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] z-10"
        style={{
          background: `linear-gradient(90deg, transparent, ${track.accent}, transparent)`,
          boxShadow: `0 0 20px ${track.accent}60`,
        }}
      />

      <div
        className="relative p-8 h-full rounded-2xl border transition-all duration-500"
        style={{
          background: "rgba(28, 37, 65, 0.55)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderColor: "rgba(255,255,255,0.06)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        }}
      >
        {/* Hover glow */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            boxShadow: `inset 0 0 40px ${track.accent}10, 0 0 40px ${track.accent}15`,
            border: `1px solid ${track.accent}30`,
          }}
        />

        {/* Icon */}
        <div
          className="relative w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110"
          style={{
            background: `${track.accent}15`,
            boxShadow: `0 0 20px ${track.accent}20`,
          }}
        >
          <Icon size={22} style={{ color: track.accent }} strokeWidth={1.5} />
        </div>

        <h3 className="font-display text-xl font-semibold text-white mb-1 tracking-tight">
          {track.title}
        </h3>
        <p
          className="text-xs font-medium uppercase tracking-widest mb-4"
          style={{ color: track.accent }}
        >
          {track.subtitle}
        </p>
        <p className="text-sm leading-relaxed text-white/55">
          {track.description}
        </p>
      </div>
    </motion.div>
  );
}

function FAQAccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      className="rounded-xl overflow-hidden border transition-colors duration-300"
      style={{
        background: "rgba(28, 37, 65, 0.45)",
        backdropFilter: "blur(16px)",
        borderColor: isOpen ? "rgba(58,134,255,0.25)" : "rgba(255,255,255,0.06)",
        boxShadow: isOpen
          ? `0 0 30px rgba(58,134,255,0.08), 0 8px 24px rgba(0,0,0,0.2)`
          : "0 4px 16px rgba(0,0,0,0.15)",
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left group"
        aria-expanded={isOpen}
      >
        <span className="font-display text-base md:text-lg font-medium text-white/90 group-hover:text-white transition-colors pr-4">
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
          style={{
            background: isOpen ? "rgba(58,134,255,0.15)" : "rgba(255,255,255,0.04)",
          }}
        >
          <ChevronDown
            size={18}
            className="text-white/60"
            strokeWidth={1.5}
          />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <motion.p
              initial={{ y: -8 }}
              animate={{ y: 0 }}
              exit={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="px-6 pb-5 text-sm leading-relaxed text-white/50"
            >
              {item.answer}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ─── Sections ────────────────────────────────────────────────── */

function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden">
      <HeroBackground />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 border border-white/10"
          style={{
            background: "rgba(28, 37, 65, 0.5)",
            backdropFilter: "blur(12px)",
          }}
        >
          <Sparkles size={14} style={{ color: COLORS.gold }} />
          <span className="text-xs font-medium tracking-widest uppercase text-white/60">
            GT Oasis · Georgia Tech
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6"
          style={{
            background: `linear-gradient(135deg, #ffffff 0%, ${COLORS.blue} 40%, ${COLORS.emerald} 70%, ${COLORS.gold} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            filter: "drop-shadow(0 0 40px rgba(58,134,255,0.3))",
          }}
        >
          DreamGT
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-10 font-light"
        >
          Embark on an island expedition where innovation, creativity, and
          technology converge to uncover tomorrow&apos;s greatest ideas.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <GlowButton variant="primary" href="#tracks">
            <Compass size={16} strokeWidth={1.5} />
            Explore Tracks
          </GlowButton>
          <GlowButton variant="secondary" href="#contact">
            <Mail size={16} strokeWidth={1.5} />
            Get in Touch
          </GlowButton>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
        >
          <motion.div
            className="w-1 h-2 rounded-full bg-white/40"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}

function TracksSection() {
  return (
    <section id="tracks" className="relative py-28 md:py-36 px-6 overflow-hidden">
      {/* Section background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 50% 40% at 50% 0%, rgba(58,134,255,0.06) 0%, transparent 60%),
            linear-gradient(180deg, transparent, rgba(11,19,41,0.5) 50%, transparent)
          `,
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <p
            className="text-xs font-medium uppercase tracking-[0.25em] mb-4"
            style={{ color: COLORS.emerald }}
          >
            Expedition Routes
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Choose Your Track
          </h2>
          <p className="text-white/40 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Four distinct paths through the island — each a gateway to
            innovation in a unique domain of technology.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6"
        >
          {TRACKS.map((track, i) => (
            <TrackCard key={track.title} track={track} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="relative py-28 md:py-36 px-6 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 100%, rgba(46,196,182,0.05) 0%, transparent 60%)`,
        }}
      />

      <div className="relative max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 md:mb-16"
        >
          <p
            className="text-xs font-medium uppercase tracking-[0.25em] mb-4"
            style={{ color: COLORS.blue }}
          >
            Before You Set Sail
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-white/40 text-sm md:text-base">
            Everything you need to know before joining the expedition.
          </p>
        </motion.div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <motion.div
              key={item.question}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
            >
              <FAQAccordionItem
                item={item}
                isOpen={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? null : i)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.06] py-16 px-6"
      style={{
        background: `linear-gradient(180deg, transparent, rgba(11,19,41,0.8))`,
      }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-display text-lg font-semibold text-white/80 mb-1 tracking-wide">
            Dream GT &bull; GT Oasis
          </p>
          <p className="text-xs text-white/30 mb-8 tracking-wider">
            &copy; 2026 Dream GT
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-white/40">
            <a
              href="tel:+17624990497"
              className="inline-flex items-center gap-2 hover:text-white/70 transition-colors duration-300"
            >
              <Phone size={14} strokeWidth={1.5} />
              (762) 499-0497
            </a>
            <span className="hidden sm:block w-px h-4 bg-white/10" />
            <a
              href="mailto:help.dreamhacks@gmail.com"
              className="inline-flex items-center gap-2 hover:text-white/70 transition-colors duration-300"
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
  return (
    <main className="relative min-h-screen overflow-x-hidden" style={{ background: COLORS.ocean }}>
      <HeroSection />
      <TracksSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
