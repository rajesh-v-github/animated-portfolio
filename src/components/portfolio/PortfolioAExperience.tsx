"use client";

import dynamic from "next/dynamic";
import CinematicOverlay from "@/components/cinematic/CinematicOverlay";

const PortfolioCanvas = dynamic(
  () => import("@/components/three/PortfolioCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 z-0 flex items-center justify-center bg-[#2B020C]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-rose-300/30 border-t-rose-400" />
      </div>
    ),
  },
);

export default function PortfolioAExperience() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-[#2B020C] via-[#4A0414] to-[#800020]">
      <PortfolioCanvas />
      <CinematicOverlay />
    </main>
  );
}
