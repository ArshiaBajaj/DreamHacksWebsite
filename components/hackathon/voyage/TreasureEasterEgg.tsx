"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useVoyage } from "./VoyageContext";
import { ShellIcon, TrophyIcon } from "../icons/IslandIcons";

export function HiddenTreasure({
  id,
  className = "",
}: {
  id: string;
  className?: string;
}) {
  const { treasures, collectTreasure } = useVoyage();
  const found = treasures.has(id);

  if (found) return null;

  return (
    <button
      type="button"
      onClick={() => collectTreasure(id)}
      className={`absolute z-30 w-10 h-10 rounded-full bg-white/90 shadow-md flex items-center justify-center hover:scale-125 transition-transform animate-pulse-soft cursor-pointer border border-adventure-sun/40 ${className}`}
      aria-label="Hidden treasure"
    >
      <ShellIcon size={22} />
    </button>
  );
}

export default function TreasureVictoryModal() {
  const { allTreasuresFound, treasures } = useVoyage();
  const [dismissed, setDismissed] = useState(false);

  const show = allTreasuresFound && !dismissed && treasures.size >= 3;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] max-w-sm mx-4"
        >
          <div className="adventure-card p-6 text-center shadow-adventure border-2 border-adventure-sun">
            <TrophyIcon size={40} className="mx-auto mb-2" />
            <h3 className="font-serif font-bold text-adventure-ink mb-1">Treasure Found!</h3>
            <p className="text-sm text-adventure-muted mb-4">
              You collected all three island shells. Show this at check-in for a surprise sticker!
            </p>
            <button type="button" onClick={() => setDismissed(true)} className="adventure-btn text-xs">
              Aye, Captain!
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
