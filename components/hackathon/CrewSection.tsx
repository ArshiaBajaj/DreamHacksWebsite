"use client";

import { ArrowUpRight } from "lucide-react";
import { CREW_INTEREST_FORM_URL, CREW_MEMBERS } from "./site-data";
import AnimateIn, { StaggerChildren, StaggerItem } from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";
import TradingCard from "./ui/TradingCard";

export default function CrewSection() {
  return (
    <section id="crew" className="py-20 md:py-28 bg-adventure-sky">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <SectionHeading
            label="The Crew"
            title={
              <>
                Built by <span className="text-adventure-ocean italic">Students</span>, for Students
              </>
            }
            description="DreamHacks was founded by Arshia Bajaj and Sudhith Mannuru — high school organizers building the hackathon they wished existed."
          />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-2 gap-5 md:gap-8 max-w-md mx-auto">
          {CREW_MEMBERS.map((member) => (
            <StaggerItem key={member.name}>
              <TradingCard
                name={member.name}
                role={member.role}
                subtitle={member.school}
                initials={member.initials}
                color={member.color}
                photoSrc={member.photoSrc}
                pattern={!member.photoSrc}
              />
            </StaggerItem>
          ))}
        </StaggerChildren>

        <AnimateIn delay={0.3}>
          <div className="text-center mt-10 max-w-lg mx-auto space-y-4">
            <p className="text-sm text-adventure-muted">
              Want to help run DreamHacks? Join the organizing crew.
            </p>
            <a
              href={CREW_INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 adventure-btn text-sm"
            >
              Crew Interest Form
              <ArrowUpRight size={16} />
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
