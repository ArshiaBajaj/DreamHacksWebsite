"use client";

import { useEffect, useState } from "react";

interface Particle {
  id: number;
  type: "bubble" | "gull";
  left: string;
  top: string;
  delay: number;
  duration: number;
  size: number;
}

export default function AmbientParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const items: Particle[] = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      type: i % 4 === 0 ? "gull" : "bubble",
      left: `${5 + Math.random() * 90}%`,
      top: `${10 + Math.random() * 80}%`,
      delay: Math.random() * 8,
      duration: 6 + Math.random() * 10,
      size: 4 + Math.random() * 8,
    }));
    setParticles(items);
  }, [reducedMotion]);

  if (reducedMotion || particles.length === 0) return null;

  return (
    <div className="fixed inset-0 z-[4] pointer-events-none overflow-hidden" aria-hidden>
      {particles.map((p) =>
        p.type === "bubble" ? (
          <span
            key={p.id}
            className="absolute rounded-full border border-adventure-ocean/20 bg-white/30 animate-float"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ) : (
          <span
            key={p.id}
            className="absolute text-adventure-ink/20 text-sm animate-float-slow"
            style={{
              left: p.left,
              top: p.top,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          >
            🕊️
          </span>
        )
      )}
    </div>
  );
}
