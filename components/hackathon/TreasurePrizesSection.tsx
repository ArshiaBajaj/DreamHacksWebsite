"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimateIn from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";
import TreasureChest from "./TreasureChest";
import { TrophyIcon } from "./icons/IslandIcons";

export default function TreasurePrizesSection() {
  const [open, setOpen] = useState(false);

  return (
    <section id="prizes" className="py-20 md:py-28 bg-adventure-sand">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <AnimateIn>
          <SectionHeading
            label="Treasure Chest"
            title={
              <>
                What&apos;s in the <span className="text-adventure-sun italic">Chest?</span>
              </>
            }
            description="Grand prize winners sail home with brand-new MacBook Neos — plus track loot, sponsor challenges, and swag."
            align="center"
          />
        </AnimateIn>

        <AnimateIn delay={0.2}>
          <div className="flex flex-col items-center">
            <TreasureChest open={open} size={140} onClick={() => setOpen((o) => !o)} />
            <p className="text-sm font-bold text-adventure-ocean mt-4">
              {open ? "Tap to close" : "Tap to open!"}
            </p>
          </div>
        </AnimateIn>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0, scale: 0.9 }}
              animate={{ opacity: 1, height: "auto", scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.9 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="captains-log rounded-3xl p-6 md:p-8 mt-8 text-left">
                <h3 className="font-serif font-bold text-2xl text-adventure-ink mb-2">
                  Grand Prize: MacBook Neo
                </h3>
                <p className="text-adventure-muted text-sm leading-relaxed mb-4">
                  Top teams take home a brand-new MacBook Neo. Plus track prizes, sponsor challenges,
                  and mystery island loot for everyone who ships a project.
                </p>
                <ul className="grid grid-cols-2 gap-3 text-sm">
                  {["MacBook Neos", "Track Prizes", "Sponsor Swag", "Mystery Loot"].map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-adventure-ocean/5 text-adventure-ink font-medium"
                    >
                      <TrophyIcon size={18} /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
