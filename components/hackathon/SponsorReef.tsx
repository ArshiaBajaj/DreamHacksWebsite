"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CONTACT_MAILTO, SPONSORS } from "./site-data";
import AnimateIn from "./ui/AnimateIn";

export default function SponsorReef() {
  return (
    <section id="sponsors" className="py-16 md:py-20 bg-white border-y border-adventure-ocean/10">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <p className="text-center text-xs font-bold uppercase tracking-widest text-adventure-muted mb-8 font-serif">
            Our Sponsor Reef
          </p>
        </AnimateIn>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {SPONSORS.map((sponsor, i) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="adventure-card p-5 flex flex-col items-center justify-center gap-2 grayscale hover:grayscale-0 transition-all duration-300 min-h-[100px]"
            >
              {"logoSrc" in sponsor && sponsor.logoSrc ? (
                <div className="relative h-14 w-10">
                  <Image
                    src={sponsor.logoSrc}
                    alt={sponsor.name}
                    fill
                    className="object-contain"
                    sizes="40px"
                  />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-xl bg-adventure-ocean/5 border border-adventure-ocean/10 flex items-center justify-center">
                  <span className="font-bold text-sm text-adventure-ocean-deep tracking-tight">
                    {sponsor.abbr}
                  </span>
                </div>
              )}
              <span className="text-[10px] font-semibold text-adventure-muted uppercase tracking-wider text-center">
                {sponsor.name}
              </span>
              {"note" in sponsor && sponsor.note ? (
                <span className="text-[9px] text-adventure-muted/70">{sponsor.note}</span>
              ) : null}
            </motion.div>
          ))}
        </div>
        <AnimateIn delay={0.2}>
          <p className="text-center mt-8">
            <a
              href={`${CONTACT_MAILTO}?subject=Sponsor%20DreamHacks`}
              className="text-sm font-semibold text-adventure-ocean hover:underline"
            >
              Become a sponsor →
            </a>
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
