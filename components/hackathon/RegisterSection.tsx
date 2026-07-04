"use client";

import { motion } from "framer-motion";
import { Instagram, Linkedin } from "lucide-react";
import { useVoyage } from "./voyage/VoyageContext";
import { TicketIcon } from "./icons/IslandIcons";

export default function RegisterSection() {
  const { openBoardingPass } = useVoyage();

  return (
    <section id="register" className="py-20 md:py-28 bg-adventure-ocean relative overflow-hidden">
      <div className="absolute inset-0 ocean-wave-bg opacity-30 animate-wave" aria-hidden />
      <div className="relative z-10 max-w-2xl mx-auto px-5 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="adventure-card !bg-white p-8 md:p-12 shadow-adventure"
        >
          <TicketIcon size={56} className="mx-auto mb-4 animate-float" />
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-adventure-ink mb-3">
            Reserve Your Berth
          </h2>
          <p className="text-adventure-muted text-sm mb-6 leading-relaxed">
            Registration opens later this summer. High school students only — grab your boarding pass
            to get notified when applications go live.
          </p>
          <button type="button" onClick={openBoardingPass} className="adventure-btn w-full sm:w-auto">
            Get Your Boarding Pass
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-adventure-ink text-white py-12 relative overflow-hidden">
      <p
        className="pointer-events-none select-none absolute bottom-0 left-0 right-0 text-center text-[clamp(3rem,12vw,8rem)] font-serif font-bold text-white/[0.04] leading-none translate-y-1/3"
        aria-hidden
      >
        DREAMHACKS
      </p>
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-serif font-bold text-lg">
            Dream<span className="text-adventure-ocean">Hacks</span>
          </p>
          <p className="text-white/50 text-xs mt-1">GT Oasis · HS-led · Georgia Tech</p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://mlh.io/code-of-conduct"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/50 hover:text-white"
          >
            MLH Code of Conduct
          </a>
          <a href="#" aria-label="Instagram" className="text-white/50 hover:text-adventure-sun">
            <Instagram size={18} />
          </a>
          <a href="#" aria-label="LinkedIn" className="text-white/50 hover:text-adventure-sun">
            <Linkedin size={18} />
          </a>
        </div>
        <p className="text-white/40 text-xs">&copy; 2026 Dream GT</p>
      </div>
    </footer>
  );
}
