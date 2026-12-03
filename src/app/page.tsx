"use client";

import dynamic from "next/dynamic";
import CinematicOverlay from "@/components/cinematic/CinematicOverlay";

const PortfolioCanvas = dynamic(
  () => import("@/components/three/PortfolioCanvas"),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 bg-[#2B020C] flex items-center justify-center z-0">
        <div className="w-10 h-10 rounded-full border-2 border-rose-300/30 border-t-rose-400 animate-spin" />
      </div>
    ),
  }
);

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-gradient-to-br from-[#2B020C] via-[#4A0414] to-[#800020] overflow-x-hidden">
      <PortfolioCanvas />
      <CinematicOverlay />
    </main>
  );
}
