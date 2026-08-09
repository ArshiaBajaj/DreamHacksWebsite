"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CONTACT_MAILTO, FEATURED_SPONSORS, SPONSORS, type Sponsor } from "./site-data";
import AnimateIn from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

function AwsLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 48" className={className} aria-hidden>
      <text
        x="40"
        y="26"
        textAnchor="middle"
        fontFamily="Arial Black, Arial, sans-serif"
        fontWeight="900"
        fontSize="22"
        fill="#232F3E"
      >
        aws
      </text>
      <path
        d="M18 34c8 6 24 8 40 2"
        fill="none"
        stroke="#FF9900"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M54 32l6 2-2 5" fill="none" stroke="#FF9900" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfosysLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 40" className={className} aria-hidden>
      <text
        x="80"
        y="28"
        textAnchor="middle"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="600"
        fontSize="26"
        fill="#007CC3"
      >
        Infosys
      </text>
    </svg>
  );
}

function EmergentLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 40" className={className} aria-hidden>
      <circle cx="14" cy="20" r="10" fill="#1A3A4A" />
      <circle cx="14" cy="20" r="4" fill="#00B4D8" />
      <text
        x="84"
        y="27"
        textAnchor="middle"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="700"
        fontSize="20"
        letterSpacing="-0.02em"
        fill="#1A3A4A"
      >
        Emergent
      </text>
    </svg>
  );
}

function SponsorMark({ sponsor, featured = false }: { sponsor: Sponsor; featured?: boolean }) {
  if (sponsor.logoKey === "aws") {
    return <AwsLogo className={featured ? "h-12 w-24" : "h-10 w-20"} />;
  }
  if (sponsor.logoKey === "infosys") {
    return <InfosysLogo className={featured ? "h-10 w-36" : "h-8 w-28"} />;
  }
  if (sponsor.logoKey === "emergent") {
    return <EmergentLogo className={featured ? "h-10 w-36" : "h-8 w-28"} />;
  }
  if (sponsor.logoSrc) {
    return (
      <div className={`relative ${featured ? "h-16 w-14" : "h-14 w-10"}`}>
        <Image
          src={sponsor.logoSrc}
          alt={sponsor.name}
          fill
          className="object-contain"
          sizes={featured ? "56px" : "40px"}
        />
      </div>
    );
  }
  return (
    <div
      className={`${
        featured ? "w-16 h-16 rounded-2xl text-base" : "w-12 h-12 rounded-xl text-sm"
      } bg-adventure-ocean/5 border border-adventure-ocean/10 flex items-center justify-center`}
    >
      <span className="font-bold text-adventure-ocean-deep tracking-tight">{sponsor.abbr}</span>
    </div>
  );
}

const partnerSponsors = SPONSORS.filter((s) => s.tier !== "featured");

export default function SponsorReef() {
  return (
    <section
      id="sponsors"
      className="py-16 md:py-24 relative overflow-hidden border-y border-adventure-ocean/10"
    >
      <div
        className="absolute inset-0 bg-gradient-to-b from-white via-adventure-sky/50 to-white"
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[min(90%,40rem)] h-40 bg-adventure-ocean/10 blur-3xl rounded-full pointer-events-none"
        aria-hidden
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative">
        <AnimateIn>
          <SectionHeading
            align="center"
            label="Our Sponsor Reef"
            title={
              <>
                Powered by our <span className="text-adventure-ocean">crew</span>
              </>
            }
            description="Proudly backed by AWS, Infosys, and Emergent — plus partners who make DreamHacks possible."
          />
        </AnimateIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto mb-12">
          {FEATURED_SPONSORS.map((sponsor, i) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -6 }}
              className="relative group"
            >
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-adventure-ocean/40 via-adventure-sun/30 to-adventure-ocean-deep/30 opacity-70 group-hover:opacity-100 transition-opacity blur-[1px]" />
              <div className="relative adventure-card rounded-3xl p-8 md:p-10 flex flex-col items-center justify-center gap-3 min-h-[160px] bg-white/95 backdrop-blur">
                <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-adventure-muted">
                  {sponsor.note ?? "Featured"}
                </span>
                <SponsorMark sponsor={sponsor} featured />
                <span className="sr-only">{sponsor.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimateIn delay={0.15}>
          <p className="text-center text-[10px] font-bold uppercase tracking-[0.22em] text-adventure-muted mb-6">
            Community partners
          </p>
        </AnimateIn>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5 max-w-5xl mx-auto">
          {partnerSponsors.map((sponsor, i) => (
            <motion.div
              key={sponsor.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="adventure-card p-5 flex flex-col items-center justify-center gap-2 grayscale hover:grayscale-0 transition-all duration-300 min-h-[100px]"
            >
              <SponsorMark sponsor={sponsor} />
              <span className="text-[10px] font-semibold text-adventure-muted uppercase tracking-wider text-center">
                {sponsor.name}
              </span>
              {sponsor.note ? (
                <span className="text-[9px] text-adventure-muted/70">{sponsor.note}</span>
              ) : null}
            </motion.div>
          ))}
        </div>

        <AnimateIn delay={0.2}>
          <p className="text-center mt-10">
            <a
              href={`${CONTACT_MAILTO}?subject=Sponsor%20DreamHacks`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-adventure-ocean hover:underline"
            >
              Become a sponsor →
            </a>
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
