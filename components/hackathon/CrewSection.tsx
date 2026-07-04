"use client";

import { CREW_MEMBERS } from "./site-data";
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
            description="DreamHacks is run by high school organizers from across Atlanta, with Georgia Tech mentors cheering us on."
          />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 md:gap-6">
          {CREW_MEMBERS.map((member) => (
            <StaggerItem key={member.name}>
              <TradingCard
                name={member.name}
                role={member.role}
                subtitle={member.school}
                initials={member.initials}
                color={member.color}
                pattern
              />
            </StaggerItem>
          ))}
        </StaggerChildren>

        <AnimateIn delay={0.3}>
          <p className="text-center text-sm text-adventure-muted mt-10 max-w-lg mx-auto">
            Photos coming soon — we&apos;re a real crew of HS students who love building things together.
          </p>
        </AnimateIn>
      </div>
    </section>
  );
}
