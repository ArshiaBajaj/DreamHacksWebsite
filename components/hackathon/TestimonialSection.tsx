"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "./site-data";
import AnimateIn from "./ui/AnimateIn";

export default function TestimonialSection() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6000);
    return () => clearInterval(id);
  }, []);

  const t = TESTIMONIALS[index];

  return (
    <section className="py-20 md:py-28 bg-adventure-ocean text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-adventure-ocean-deep to-adventure-ocean" />

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 text-center">
        <AnimateIn>
          <p className="adventure-pill !bg-white/15 !border-white/25 !text-white mb-8 inline-block">
            Island Stories
          </p>
        </AnimateIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <blockquote className="font-serif text-xl md:text-2xl font-medium leading-relaxed mb-6 italic">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <p className="font-bold">{t.author}</p>
            <p className="text-white/70 text-sm mt-1">{t.role}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center justify-center gap-2 mt-8">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === index ? "bg-adventure-sun w-6" : "bg-white/40"
              }`}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
