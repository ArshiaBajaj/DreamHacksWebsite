"use client";

import { motion } from "framer-motion";
import { Plane, QrCode } from "lucide-react";
import { EVENT_DATE } from "./site-data";
import { useVoyage } from "./voyage/VoyageContext";
import AnimateIn from "./ui/AnimateIn";

const eventDate = EVENT_DATE.toLocaleDateString("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export default function EventTicket() {
  const { openBoardingPass } = useVoyage();

  return (
    <section className="relative py-10 md:py-14 bg-[#f4f9fb] overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <AnimateIn>
          <div className="relative">
            {/* Ticket shadow stack */}
            <div className="absolute inset-0 translate-y-2 translate-x-1 rounded-2xl bg-adventure-ink/5" aria-hidden />
            <div className="absolute inset-0 translate-y-1 translate-x-0.5 rounded-2xl bg-adventure-ink/[0.03]" aria-hidden />

            <motion.div
              className="relative bg-[#fffdf8] rounded-2xl border border-adventure-ocean/10 overflow-hidden shadow-[0_20px_60px_rgba(26,58,74,0.1)]"
              whileHover={{ y: -2 }}
              transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            >
              {/* Header strip */}
              <div className="flex items-center justify-between px-5 sm:px-8 py-3 bg-adventure-ink text-white">
                <div className="flex items-center gap-2">
                  <Plane size={16} className="text-adventure-sun" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.25em]">
                    DreamHacks · Boarding Pass
                  </span>
                </div>
                <span className="text-[10px] font-mono text-white/60">DH-2026-HS</span>
              </div>

              <div className="flex flex-col lg:flex-row">
                {/* Main stub */}
                <div className="flex-1 px-5 sm:px-8 py-6 sm:py-8 border-b lg:border-b-0 lg:border-r border-dashed border-adventure-ocean/20">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-adventure-muted mb-6">
                    Passenger · High School Student
                  </p>

                  <div className="flex items-stretch justify-between gap-4 mb-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-adventure-muted mb-1">
                        From
                      </p>
                      <p className="text-3xl sm:text-4xl font-serif font-bold text-adventure-ink">ISLD</p>
                      <p className="text-xs text-adventure-muted mt-0.5">Island Harbor</p>
                      <p className="text-xs font-semibold text-adventure-ocean mt-2">{eventDate}</p>
                      <p className="text-[10px] text-adventure-muted">9:00 AM</p>
                    </div>

                    <div className="flex flex-col items-center justify-center px-2 min-w-[80px]">
                      <div className="w-full border-t-2 border-dashed border-adventure-ocean/25 relative">
                        <Plane
                          size={18}
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-adventure-ocean bg-[#fffdf8] px-1"
                        />
                      </div>
                      <p className="text-[9px] font-bold uppercase tracking-wider text-adventure-muted mt-3">
                        48 hr voyage
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-adventure-muted mb-1">
                        To
                      </p>
                      <p className="text-3xl sm:text-4xl font-serif font-bold text-adventure-ink">ATL</p>
                      <p className="text-xs text-adventure-muted mt-0.5">GT Oasis</p>
                      <p className="text-xs font-semibold text-adventure-ocean mt-2">Late Aug 2026</p>
                      <p className="text-[10px] text-adventure-muted">Georgia Tech</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                    {[
                      { label: "Flight", value: "DH 2026" },
                      { label: "Gate", value: "CREW" },
                      { label: "Class", value: "HS" },
                      { label: "Fare", value: "FREE" },
                    ].map((item) => (
                      <div key={item.label} className="rounded-xl bg-adventure-ocean/[0.06] px-3 py-2">
                        <p className="text-[9px] font-bold uppercase tracking-wider text-adventure-muted">
                          {item.label}
                        </p>
                        <p className="text-sm font-bold text-adventure-ink font-mono">{item.value}</p>
                      </div>
                    ))}
                  </div>

                  <p className="text-sm text-adventure-muted leading-relaxed max-w-lg">
                    High school students only. No experience required — chart your course through workshops,
                    mentors, and island zones. Meals, Wi‑Fi, and swag included.
                  </p>
                </div>

                {/* Tear-off stub */}
                <div className="lg:w-52 flex flex-row lg:flex-col items-center justify-between gap-4 px-5 sm:px-6 py-6 bg-adventure-sky/50 relative">
                  <div className="hidden lg:block absolute left-0 top-4 bottom-4 w-px border-l border-dashed border-adventure-ocean/25" />

                  <div className="text-center lg:text-left">
                    <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-adventure-muted mb-2">
                      Status
                    </p>
                    <span className="inline-block px-3 py-1 rounded-full bg-adventure-palm/15 text-adventure-palm text-[10px] font-bold uppercase tracking-wider">
                      Boarding Open
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-2 opacity-40">
                    <QrCode size={48} strokeWidth={1} />
                    <p className="text-[8px] font-mono text-adventure-muted">SCAN TO APPLY</p>
                  </div>

                  <button
                    type="button"
                    onClick={openBoardingPass}
                    className="cinematic-btn-primary text-xs !px-5 !py-3 w-full lg:w-auto whitespace-nowrap"
                  >
                    Reserve Berth
                  </button>
                </div>
              </div>

              {/* Barcode strip */}
              <div className="px-5 sm:px-8 py-3 border-t border-adventure-ocean/10 bg-white flex items-center justify-between gap-4">
                <div className="flex gap-[3px] items-end h-8 flex-1 max-w-xs opacity-30">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div
                      key={i}
                      className="bg-adventure-ink w-[2px]"
                      style={{ height: `${12 + (i % 5) * 4}px` }}
                    />
                  ))}
                </div>
                <p className="text-[9px] font-mono text-adventure-muted shrink-0">
                  SEAT TBD · PASSENGER: YOU · MLH CODE OF CONDUCT APPLIES
                </p>
              </div>
            </motion.div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
