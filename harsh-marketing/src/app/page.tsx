"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ModeSelection from "@/components/ModeSelection";
import VisualizerStudio from "@/components/VisualizerStudio";
import TileCollections from "@/components/TileCollections";
import HowItWorks from "@/components/HowItWorks";
import AboutHarshMarketing from "@/components/AboutHarshMarketing";
import Footer from "@/components/Footer";

export default function Home() {
  const [selectedTileIdForStudio, setSelectedTileIdForStudio] = useState<string>("marble-calacatta");

  const scrollToModes = () => {
    const el = document.getElementById("modes");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToStudio = () => {
    const el = document.getElementById("visualizer-studio");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleTileSelectForStudio = (tileId: string) => {
    setSelectedTileIdForStudio(tileId);
    scrollToStudio();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141414] font-sans selection:bg-[#D4AF37]/25 selection:text-[#141414]">
      {/* 1. Header / Navbar */}
      <Navbar onOpenStudio={scrollToStudio} />

      <main className="flex-1">
        {/* 2. Hero Section */}
        <Hero onStartVisualizing={scrollToModes} />

        {/* 3. Visualization Mode Selection */}
        <ModeSelection onSelectNormalAI={scrollToStudio} />

        {/* Interactive Normal AI Working Room-Photo Upload Interface */}
        <VisualizerStudio initialTileId={selectedTileIdForStudio} />

        {/* 4. Tile Collections (Marble, Wooden, Ceramic, Glossy, Stone) */}
        <TileCollections onSelectTileForStudio={handleTileSelectForStudio} />

        {/* 5. How It Works (Upload Photo, Choose Tiles, Visualize Space, Save Design) */}
        <HowItWorks onStartVisualizing={scrollToStudio} />

        {/* About & Brand Endorsement: Powered by Harsh Marketing */}
        <AboutHarshMarketing />
      </main>

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
