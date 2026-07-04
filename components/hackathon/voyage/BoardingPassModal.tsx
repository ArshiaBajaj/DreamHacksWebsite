"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plane } from "lucide-react";
import { useVoyage } from "./VoyageContext";

export default function BoardingPassModal() {
  const { boardingPassOpen, closeBoardingPass } = useVoyage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [school, setSchool] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("DreamHacks 2026 — Reserve Your Berth");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nSchool: ${school}\n\nPlease notify me when registration opens!`
    );
    window.location.href = `mailto:help.dreamhacks@gmail.com?subject=${subject}&body=${body}`;
    closeBoardingPass();
  };

  return (
    <AnimatePresence>
      {boardingPassOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-adventure-ink/60 backdrop-blur-sm"
          onClick={closeBoardingPass}
        >
          <motion.div
            initial={{ scale: 0.9, y: 30, rotateX: 8 }}
            animate={{ scale: 1, y: 0, rotateX: 0 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md"
          >
            <button
              type="button"
              onClick={closeBoardingPass}
              className="absolute -top-3 -right-3 z-10 w-8 h-8 rounded-full bg-white shadow-card flex items-center justify-center text-adventure-muted hover:text-adventure-ink"
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div className="rounded-3xl overflow-hidden shadow-adventure border-4 border-white">
              <div className="bg-gradient-to-r from-adventure-ocean-deep to-adventure-ocean px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="text-white/70 text-[10px] font-bold uppercase tracking-widest">
                    Boarding Pass
                  </p>
                  <p className="text-white font-bold text-lg">DreamHacks 2026</p>
                </div>
                <Plane className="text-adventure-sun" size={28} />
              </div>

              <div className="bg-adventure-sand px-6 py-5 relative">
                <div className="absolute right-0 top-0 bottom-0 w-8 border-l-2 border-dashed border-adventure-ocean/20" />

                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-adventure-muted">
                      From
                    </p>
                    <p className="text-2xl font-bold text-adventure-ink">ISLD</p>
                    <p className="text-xs text-adventure-muted">Island Harbor</p>
                  </div>
                  <div className="flex-1 mx-4 border-t-2 border-dashed border-adventure-ocean/30 relative">
                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-adventure-sand px-2 text-adventure-ocean text-lg">
                      ✈
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-adventure-muted">
                      To
                    </p>
                    <p className="text-2xl font-bold text-adventure-ink">ATL</p>
                    <p className="text-xs text-adventure-muted">GT Oasis</p>
                  </div>
                </div>

                <p className="text-xs text-adventure-muted mb-4">
                  Late August 2026 · High school students only · Free admission
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    placeholder="Your name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="adventure-input"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="adventure-input"
                  />
                  <input
                    type="text"
                    placeholder="High school"
                    required
                    value={school}
                    onChange={(e) => setSchool(e.target.value)}
                    className="adventure-input"
                  />
                  <button type="submit" className="adventure-btn w-full">
                    Reserve Your Berth
                  </button>
                </form>
              </div>

              <div className="bg-white px-6 py-3 flex justify-between text-[10px] font-mono text-adventure-muted">
                <span>DH-2026-HS</span>
                <span>CLASS: CREW</span>
                <span>SEAT: TBD</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
