"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutHarshMarketing from "@/components/AboutHarshMarketing";
import FeatureDescriptions from "@/components/FeatureDescriptions";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#141414] font-sans selection:bg-[#D4AF37]/25 selection:text-[#141414]">
      {/* 1. Header / Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* 2. Premium Text-Based Hero Section with "Start Visualizing" Button */}
        <Hero />

        {/* 3. Introduction to TileNova (Powered by Harsh Marketing) */}
        <AboutHarshMarketing />

        {/* 4. Brief Feature Descriptions (Software Capabilities Grid) */}
        <FeatureDescriptions />

        {/* 5. How It Works (Workflow Overview) */}
        <HowItWorks />
      </main>

      {/* 6. Footer */}
      <Footer />
    </div>
  );
}
