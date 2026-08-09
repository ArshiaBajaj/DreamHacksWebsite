"use client";

import { ArrowUpRight, Calendar, Monitor, Sparkles } from "lucide-react";
import { BYTEFIGHT_REGISTRATION_URL, WORKSHOP_HOSTS } from "./site-data";
import AnimateIn, { StaggerChildren, StaggerItem } from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

export default function EventsCTA() {
  return (
    <section id="workshops" className="py-16 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <SectionHeading
            label="Workshops & Mini-Events"
            title={
              <>
                Learn from <span className="text-adventure-ocean italic">Partners</span>
              </>
            }
            description="Four workshop blocks on hackathon day — plus a free online coding competition the week before."
          />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {WORKSHOP_HOSTS.map((host) => (
            <StaggerItem key={host.name}>
              <article className="adventure-card h-full p-6 flex flex-col">
                <span className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-adventure-ocean/10 text-adventure-ocean text-[10px] font-bold uppercase tracking-wider mb-4">
                  <Sparkles size={12} />
                  Workshop
                </span>
                <h3 className="font-serif font-bold text-xl text-adventure-ink mb-1">{host.name}</h3>
                <p className="text-xs font-semibold text-adventure-ocean mb-3">{host.role}</p>
                <p className="text-sm text-adventure-muted leading-relaxed mt-auto">{host.description}</p>
              </article>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <AnimateIn delay={0.15}>
          <div className="relative rounded-3xl overflow-hidden bg-adventure-ocean-deep shadow-adventure">
            <div className="absolute inset-0 bg-gradient-to-br from-adventure-ocean to-adventure-ocean-deep opacity-90" />
            <div className="absolute inset-0 ocean-wave-bg opacity-20" aria-hidden />
            <div className="relative z-10 px-6 sm:px-10 py-10 md:py-12 grid grid-cols-1 lg:grid-cols-[1.4fr_auto] gap-8 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-white text-[10px] font-bold uppercase tracking-[0.18em] mb-4">
                  <Calendar size={12} />
                  Pre-Hackathon Event
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-3">
                  DreamHacks × ByteFight National Coding Competition
                </h3>
                <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-2xl mb-5">
                  Build an autonomous bot and compete online against students nationwide during the week of
                  August 22–29, 2026. Free, ages 13+, and completely separate from the in-person hackathon —
                  join either or both. Winners recognized live at DreamHacks.
                </p>
                <ul className="flex flex-wrap gap-3 text-xs text-white/70">
                  <li className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
                    <Monitor size={12} />
                    Online · Aug 22–29
                  </li>
                  <li className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
                    Free · Ages 13+
                  </li>
                  <li className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10">
                    Not required for DreamHacks
                  </li>
                </ul>
              </div>
              <div className="flex flex-col gap-3 sm:items-start lg:items-end">
                <a
                  href={BYTEFIGHT_REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 cinematic-btn-primary w-full sm:w-auto"
                >
                  Register for ByteFight
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="#schedule"
                  className="text-center text-xs font-semibold text-white/70 hover:text-white transition-colors"
                >
                  View hackathon schedule →
                </a>
              </div>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
