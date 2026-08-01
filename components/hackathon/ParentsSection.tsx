"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Heart, Anchor } from "lucide-react";
import { PARENT_FAQ, CONTACT_FOUNDERS } from "./site-data";
import AnimateIn from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

export default function ParentsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="parents" className="py-20 md:py-28 bg-adventure-sky">
      <div className="relative max-w-4xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            <div className="adventure-card p-6 text-center shrink-0 w-full md:w-64">
              <Anchor className="mx-auto text-adventure-ocean mb-3" size={36} />
              <p className="text-xs font-bold uppercase tracking-wider text-adventure-muted">
                Harbor Master&apos;s Office
              </p>
              <p className="font-bold text-adventure-ink mt-1">Open Daily</p>
              <div className="mt-3 space-y-2 text-left">
                {CONTACT_FOUNDERS.map((person) => (
                  <div key={person.name} className="text-[11px] text-adventure-muted leading-snug">
                    <p className="font-semibold text-adventure-ink">{person.name.split(" ")[0]}</p>
                    <a href={person.emailHref} className="hover:text-adventure-ocean break-all">
                      {person.email}
                    </a>
                    <br />
                    <a href={person.phoneHref} className="hover:text-adventure-ocean">
                      {person.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <SectionHeading
              label="Parent Corner"
              title={
                <>
                  Questions from{" "}
                  <span className="text-adventure-ocean">Parents</span>?
                </>
              }
              description="We want you to feel confident about your student's adventure. Here's what parents usually ask."
            />
          </div>
        </AnimateIn>

        <div className="flex items-center justify-center gap-2 mb-8 text-adventure-coral">
          <Heart size={18} fill="currentColor" />
          <span className="text-sm font-semibold">Safe, supervised, and student-led</span>
        </div>

        <div className="space-y-2">
          {PARENT_FAQ.map((item, i) => (
            <div key={item.question} className="captains-log rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="font-semibold text-sm text-adventure-ink pr-4">
                  {item.question}
                </span>
                <motion.span animate={{ rotate: openIndex === i ? 180 : 0 }}>
                  <ChevronDown size={18} className="text-adventure-ocean shrink-0" />
                </motion.span>
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-4 text-sm text-adventure-muted leading-relaxed border-t border-adventure-ocean/10 pt-3">
                      {item.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
