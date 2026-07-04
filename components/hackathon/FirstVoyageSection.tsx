"use client";

import { FIRST_VOYAGE_STEPS } from "./site-data";
import AnimateIn, { StaggerChildren, StaggerItem } from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

export default function FirstVoyageSection() {
  return (
    <section id="first-voyage" className="py-20 md:py-28 bg-white">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <SectionHeading
            label="First Voyage"
            title={
              <>
                Never Hacked Before?{" "}
                <span className="text-adventure-ocean">No Problem.</span>
              </>
            }
            description="Most of our crew started with zero hackathon experience. Here's how your adventure unfolds."
          />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {FIRST_VOYAGE_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <StaggerItem key={step.step}>
                <div className="adventure-card p-6 md:p-8 h-full hover:shadow-adventure transition-shadow group">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-adventure-ocean/10 flex items-center justify-center text-adventure-ocean-deep font-bold text-lg group-hover:scale-110 transition-transform">
                      {step.step}
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-adventure-sun/20 flex items-center justify-center">
                      <Icon size={20} className="text-adventure-ocean-deep" />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg text-adventure-ink mb-2">{step.title}</h3>
                  <p className="text-sm text-adventure-muted leading-relaxed">{step.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerChildren>
      </div>
    </section>
  );
}
