"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "./site-data";
import AnimateIn from "./ui/AnimateIn";
import SectionHeading from "./ui/SectionHeading";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 md:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <SectionHeading
            label="FAQ"
            title={
              <>
                Got <span className="text-adventure-ocean">Questions?</span>
              </>
            }
            description="Everything high school hackers ask us before setting sail."
            align="center"
          />
        </AnimateIn>

        <div className="space-y-2">
          {FAQ_ITEMS.map((item, i) => (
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
