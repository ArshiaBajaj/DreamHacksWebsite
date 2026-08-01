"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MENTORS } from "./site-data";
import AnimateIn, { StaggerChildren, StaggerItem } from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";
import TradingCard from "./ui/TradingCard";
import { CompassIcon } from "./icons/IslandIcons";

export default function MentorHarborSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="mentors" className="py-20 md:py-28 bg-adventure-ocean/10 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 right-0 h-24 ocean-wave-bg opacity-50" aria-hidden />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
        <AnimateIn>
          <SectionHeading
            label="Mentor Harbor"
            title={
              <>
                Drop Anchor with a{" "}
                <span className="text-adventure-ocean italic">Mentor</span>
              </>
            }
            description="GT students and industry pros hang out at the pier during the event. Ask anything — no question is too basic."
          />
        </AnimateIn>

        <StaggerChildren className="grid grid-cols-1 gap-5 mb-10 max-w-[200px] mx-auto">
          {MENTORS.map((mentor, i) => (
            <StaggerItem key={mentor.name}>
              <button
                type="button"
                onClick={() => setActive(i)}
                className={`w-full text-left transition-all rounded-sm ${
                  active === i ? "ring-2 ring-adventure-ocean ring-offset-2" : ""
                }`}
              >
                <TradingCard
                  name={mentor.name}
                  role="Mentor"
                  subtitle={mentor.expertise}
                  initials={mentor.initials}
                  color="#0077B6"
                  photoSrc={mentor.photoSrc}
                  pattern={!mentor.photoSrc}
                />
              </button>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="captains-log rounded-3xl p-6 md:p-8 text-center max-w-md mx-auto"
          >
            <CompassIcon size={40} className="mx-auto mb-3" />
            <h3 className="font-serif font-bold text-xl text-adventure-ink">{MENTORS[active].name}</h3>
            <p className="text-adventure-ocean font-semibold mt-1">{MENTORS[active].expertise}</p>
            <p className="text-sm text-adventure-muted mt-3">
              Office hours during the event — find them at Mentor Pier!
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
