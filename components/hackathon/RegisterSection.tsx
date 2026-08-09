"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Linkedin, Sparkles } from "lucide-react";
import { APPLICATION_FORM_URL, DISCORD_URL, INSTAGRAM_URL, LINKEDIN_URL, MLH_CODE_OF_CONDUCT_URL } from "./site-data";
import { TicketIcon } from "./icons/IslandIcons";

export default function RegisterSection() {
  return (
    <section id="register" className="py-20 md:py-28 bg-adventure-ocean relative overflow-hidden">
      <div className="absolute inset-0 ocean-wave-bg opacity-30 animate-wave" aria-hidden />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-adventure-sun/10 blur-[120px] pointer-events-none"
        aria-hidden
      />

      <div className="relative z-10 max-w-2xl mx-auto px-5">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[2rem] p-[1px] bg-gradient-to-br from-adventure-sun/60 via-white/40 to-white/30 shadow-[0_24px_80px_rgba(0,0,0,0.18)]"
        >
          <div className="rounded-[31px] bg-white p-8 md:p-12 text-center overflow-hidden relative">
            <div
              className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-adventure-ocean/5 pointer-events-none"
              aria-hidden
            />
            <div
              className="absolute -bottom-12 -left-12 w-32 h-32 rounded-full bg-adventure-sun/10 pointer-events-none"
              aria-hidden
            />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-adventure-ocean/10 text-adventure-ocean text-[10px] font-extrabold uppercase tracking-[0.18em] mb-5">
                <Sparkles size={12} />
                Registration Open
              </span>

              <TicketIcon size={52} className="mx-auto mb-5 text-adventure-ocean animate-float" />

              <h2 className="font-extrabold text-2xl md:text-3xl text-adventure-ink mb-3 tracking-tight">
                Join the Crew
              </h2>

              <p className="text-adventure-muted text-sm md:text-base mb-2 leading-relaxed max-w-md mx-auto font-semibold">
                Ready for DreamHacks? Register on MLH for workshops, prizes, speakers, and a full day
                of building at Georgia Tech.
              </p>
              <p className="text-adventure-muted/70 text-xs mb-8 font-semibold">
                Georgia high schoolers · ~150 spots · Free to attend
              </p>

              <a
                href={APPLICATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-adventure-ocean to-adventure-ocean-deep text-white text-sm font-extrabold shadow-[0_8px_32px_rgba(0,119,182,0.35)] hover:shadow-[0_12px_40px_rgba(0,119,182,0.45)] hover:brightness-110 transition-all duration-300"
              >
                Register on MLH
                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>

              <p className="text-[11px] text-adventure-muted/60 mt-5 font-semibold">
                Opens in a new tab · Powered by MLH
              </p>
              <p className="text-[11px] text-adventure-muted/60 mt-2 font-semibold">
                Already registered?{" "}
                <a
                  href={DISCORD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-adventure-ocean font-extrabold hover:underline"
                >
                  Join our Discord
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-adventure-ink text-white py-12 relative overflow-hidden">
      <p
        className="pointer-events-none select-none absolute bottom-0 left-0 right-0 text-center text-[clamp(3rem,12vw,8rem)] font-extrabold text-white/[0.04] leading-none translate-y-1/3"
        aria-hidden
      >
        DREAMHACKS
      </p>
      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-extrabold text-lg tracking-tight">
            Dream<span className="text-adventure-ocean">Hacks</span>
          </p>
          <p className="text-white/50 text-xs mt-1 font-semibold">
            Aug 30, 2026 · Instructional Center · Founded by Arshia &amp; Sudhith
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={MLH_CODE_OF_CONDUCT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/50 hover:text-white font-semibold"
          >
            MLH Code of Conduct
          </a>
          <a
            href={DISCORD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/50 hover:text-white font-semibold"
          >
            Discord
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-white/50 hover:text-adventure-sun transition-colors"
          >
            <Instagram size={18} />
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white/50 hover:text-adventure-sun transition-colors"
          >
            <Linkedin size={18} />
          </a>
        </div>
        <p className="text-white/40 text-xs font-semibold">&copy; 2026 DreamHacks</p>
      </div>
    </footer>
  );
}
