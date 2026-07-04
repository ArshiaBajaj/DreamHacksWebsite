"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SITE_IMAGE } from "../site-data";
import { motion, AnimatePresence } from "framer-motion";
import SailboatSvg from "./SailboatSvg";

const INTRO_KEY = "dh-intro-seen";

export default function IntroCutscene() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    try {
      if (!sessionStorage.getItem(INTRO_KEY) && !mq.matches) {
        setVisible(true);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const dismiss = () => {
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {
      /* ignore */
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-adventure-ink"
        >
          <Image
            src={SITE_IMAGE}
            alt=""
            fill
            className="object-cover object-center opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-adventure-ocean/30 via-transparent to-adventure-ink/80" />

          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative z-10 text-center px-6 max-w-lg"
          >
            <motion.div
              animate={{ x: [-20, 20, -20] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="flex justify-center mb-8"
            >
              <SailboatSvg size={100} />
            </motion.div>
            <p className="text-adventure-sun text-xs font-bold uppercase tracking-[0.3em] mb-3">
              Captain&apos;s Log
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Setting Sail for DreamHacks
            </h2>
            <p className="text-white/70 text-sm leading-relaxed mb-8">
              Your island adventure awaits at Georgia Tech. High schoolers only — chart your course
              through workshops, mentors, and treasure.
            </p>
            <button type="button" onClick={dismiss} className="adventure-btn">
              Begin the Voyage
            </button>
            <button
              type="button"
              onClick={dismiss}
              className="block mx-auto mt-4 text-white/50 text-xs hover:text-white/80 transition-colors"
            >
              Skip intro
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
