"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

interface VoyageContextValue {
  scrollProgress: number;
  boardingPassOpen: boolean;
  openBoardingPass: () => void;
  closeBoardingPass: () => void;
  treasures: Set<string>;
  collectTreasure: (id: string) => void;
  allTreasuresFound: boolean;
  soundEnabled: boolean;
  toggleSound: () => void;
}

const VoyageContext = createContext<VoyageContextValue | null>(null);

const TREASURE_IDS = ["shell-map", "shell-hero", "shell-sunset"] as const;

export function VoyageProvider({ children }: { children: React.ReactNode }) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [boardingPassOpen, setBoardingPassOpen] = useState(false);
  const [treasures, setTreasures] = useState<Set<string>>(new Set());
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("dh-treasures");
      if (saved) setTreasures(new Set(JSON.parse(saved)));
    } catch {
      /* ignore */
    }
  }, []);

  const collectTreasure = useCallback((id: string) => {
    setTreasures((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      try {
        sessionStorage.setItem("dh-treasures", JSON.stringify([...next]));
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const openBoardingPass = useCallback(() => setBoardingPassOpen(true), []);
  const closeBoardingPass = useCallback(() => setBoardingPassOpen(false), []);
  const toggleSound = useCallback(() => setSoundEnabled((s) => !s), []);

  const allTreasuresFound = TREASURE_IDS.every((id) => treasures.has(id));

  return (
    <VoyageContext.Provider
      value={{
        scrollProgress,
        boardingPassOpen,
        openBoardingPass,
        closeBoardingPass,
        treasures,
        collectTreasure,
        allTreasuresFound,
        soundEnabled,
        toggleSound,
      }}
    >
      {children}
    </VoyageContext.Provider>
  );
}

export function useVoyage() {
  const ctx = useContext(VoyageContext);
  if (!ctx) throw new Error("useVoyage must be used within VoyageProvider");
  return ctx;
}

export { TREASURE_IDS };
