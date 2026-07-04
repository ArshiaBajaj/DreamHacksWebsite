"use client";

import { VoyageProvider } from "./VoyageContext";
import ScrollVoyageBar from "./ScrollVoyageBar";
import ScrollSkyTint from "./ScrollSkyTint";
import IntroCutscene from "./IntroCutscene";
import BoardingPassModal from "./BoardingPassModal";
import TreasureVictoryModal from "./TreasureEasterEgg";
import SmoothScroll from "./SmoothScroll";
import VoyageChapters from "./VoyageChapters";

export default function VoyageShell({ children }: { children: React.ReactNode }) {
  return (
    <VoyageProvider>
      <SmoothScroll />
      <ScrollSkyTint />
      <ScrollVoyageBar />
      <VoyageChapters />
      <IntroCutscene />
      <BoardingPassModal />
      <TreasureVictoryModal />
      {children}
    </VoyageProvider>
  );
}
