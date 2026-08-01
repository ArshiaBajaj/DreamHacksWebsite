"use client";

import { ArrowUpRight, Scale } from "lucide-react";
import { JUDGE_APPLICATION_URL, JUDGES } from "./site-data";
import AnimateIn, { StaggerChildren, StaggerItem } from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";
import TradingCard from "./ui/TradingCard";

export default function JudgesSection() {
  return (
    <section id="judges" className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <AnimateIn>
          <SectionHeading
            label="The Jury Dock"
            title={
              <>
                Meet Our <span className="text-adventure-ocean italic">Judges</span>
              </>
            }
            description="Professionals, educators, and builders who review projects, give feedback, and help crown the winners."
          />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-2 gap-5 md:gap-8 mb-10 max-w-md mx-auto">
          {JUDGES.map((judge) => (
            <StaggerItem key={judge.name}>
              <TradingCard
                name={judge.name}
                role={judge.role}
                subtitle="DreamHacks 2026"
                initials={judge.initials}
                color="#9B5DE5"
                photoSrc={judge.photoSrc}
                pattern={!judge.photoSrc}
              />
            </StaggerItem>
          ))}
        </StaggerChildren>

        <AnimateIn delay={0.2}>
          <div className="max-w-xl mx-auto text-center adventure-card p-6 md:p-8">
            <Scale className="mx-auto text-adventure-ocean mb-3" size={28} />
            <h3 className="font-serif font-bold text-xl text-adventure-ink mb-2">
              Want to judge DreamHacks?
            </h3>
            <p className="text-sm text-adventure-muted leading-relaxed mb-5">
              We&apos;re looking for professionals, educators, university students, and experienced
              developers. About 2–3 hours on event day — no prior judging experience required.
            </p>
            <a
              href={JUDGE_APPLICATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 adventure-btn text-sm"
            >
              Judge Interest Form
              <ArrowUpRight size={16} />
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
