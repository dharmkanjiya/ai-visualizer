"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Visualize360Page() {
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  // Staged photos for the 6-angle capture checklist
  const [angles, setAngles] = useState([
    { id: "front", label: "01. Front Wall (North)", status: "Uploaded", file: "living_north_view.jpg", tip: "Face the primary wall straight on" },
    { id: "right", label: "02. Right Wall (East)", status: "Uploaded", file: "living_east_window.jpg", tip: "Rotate 90° clockwise, capture side daylight" },
    { id: "back", label: "03. Back Wall (South)", status: "Uploaded", file: "living_south_entrance.jpg", tip: "Face opposite entryway or seating" },
    { id: "left", label: "04. Left Wall (West)", status: "Uploaded", file: "living_west_bookshelf.jpg", tip: "Complete 360 loop facing last side wall" },
    { id: "floor", label: "05. Floor Angle (45°)", status: "Uploaded", file: "floor_perspective_45.jpg", tip: "Tilt camera 45° down toward room center" },
    { id: "ceiling", label: "06. Ceiling Elevation", status: "Uploaded", file: "ceiling_cove_light.jpg", tip: "Tilt up 45° to register ambient light sources" },
  ]);

  // Sample 360 room perspectives for conceptual walkthrough
  const perspectiveFrames = [
    {
      angle: "0° Facing North Grand Wall",
      tile: "Calacatta Gold Supreme Marble",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
      details: "Main salon vista featuring bookmatched marble floor planes and floor-to-ceiling drapery.",
    },
    {
      angle: "90° Facing East Garden Terrace",
      tile: "Calacatta Gold Supreme Marble",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
      details: "Morning sun reflections mapping glossy sheen and specular reflections across tile seams.",
    },
    {
      angle: "180° Facing South Dining Pavilion",
      tile: "Calacatta Gold Supreme Marble",
      image: "https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=1200&q=85",
      details: "Transition corridor with architectural shadow falloffs and true millimeter grout lines.",
    },
    {
      angle: "270° Facing West Hearth & Library",
      tile: "Calacatta Gold Supreme Marble",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
      details: "Warm ambient wall illumination interacting with polished vitreous surface reflectivity.",
    },
  ];

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail) return;
    setWaitlistSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-[#FAF8F5] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1 pt-28 pb-20">
        {/* Top Breadcrumb & Status */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs text-[#FAF8F5]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#D4AF37]">360° Home Visualization (R&D)</span>
            </div>

            <Link
              href="/#visualizer-studio"
              className="text-xs font-semibold text-[#EAD9BE] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
            >
              <span>← Switch to Working Normal AI Studio</span>
            </Link>
          </div>
        </div>

        {/* Hero Technology Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Transparent Technology Transparency Notice */}
          <div className="mb-10 rounded-2xl bg-[#D4AF37]/10 border-2 border-[#D4AF37]/50 p-6 sm:p-8 backdrop-blur-md shadow-[0_0_30px_rgba(212,175,55,0.15)]">
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37] text-[#141414] flex items-center justify-center shrink-0 font-bold text-lg">
                ℹ
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-base sm:text-lg font-serif font-bold text-[#EAD9BE]">
                    Technology Transparency & Development Notice
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold bg-[#D4AF37] text-[#141414]">
                    Active R&D Phase
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#FAF8F5]/85 leading-relaxed">
                  <strong>Please Note:</strong> Full 3D room reconstruction and live 360° spatial exploration is an advanced technology currently under active research and development by the <strong>TileNova</strong> and <strong>Harsh Marketing</strong> engineering team.
                </p>
                <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
                  We do <em>not</em> claim or pretend that 3D reconstruction is already functional for live customer uploads today. Instead, this page outlines the upcoming multi-angle capture protocol, the neural radiance reconstruction pipeline, and allows early adopters to join our private beta. For instant single-photo visualizations, please use our fully operational{" "}
                  <Link href="/#visualizer-studio" className="text-[#D4AF37] underline underline-offset-2 font-semibold">
                    Normal AI Studio
                  </Link>.
                </p>
              </div>
            </div>
          </div>

          {/* Heading */}
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/30 text-xs text-[#D4AF37] uppercase tracking-widest font-semibold">
              Next-Gen Spatial Computing
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-tight">
              360° Room Reconstruction & Neural Radiance.
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F5]/75 font-light leading-relaxed">
              Why settle for a single viewpoint? By uploading multiple room photos captured from varying vantage points, TileNova’s future spatial engine synthesizes true volumetric depth, reflections, and seamless 360° walkarounds.
            </p>
          </div>
        </section>

        {/* Conceptual 360° Walkthrough Simulator Mockup */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="rounded-3xl bg-[#1B1B1B] border border-[#D4AF37]/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#C5A880] font-semibold">
                  Conceptual Interactive Prototype
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5]">
                  Multi-Perspective Room Exploration
                </h3>
              </div>

              {/* Angle Switcher Controls */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                {perspectiveFrames.map((frame, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveAngleIndex(index)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                      activeAngleIndex === index
                        ? "bg-[#D4AF37] text-[#141414] shadow-md shadow-[#D4AF37]/20"
                        : "bg-white/5 text-[#FAF8F5]/70 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    Angle {index * 90}°
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated 360 Viewport */}
            <div className="relative rounded-2xl overflow-hidden h-[420px] sm:h-[520px] bg-black border border-white/10">
              <div
                className="w-full h-full bg-cover bg-center transition-all duration-700 ease-out"
                style={{
                  backgroundImage: `url(${perspectiveFrames[activeAngleIndex].image})`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

              {/* Overlay Badges */}
              <div className="absolute top-6 left-6 flex items-center gap-3">
                <div className="px-3.5 py-1.5 rounded-full bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/50 text-xs font-mono text-[#D4AF37] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span>{perspectiveFrames[activeAngleIndex].angle}</span>
                </div>
              </div>

              {/* 360 Rotation Compass */}
              <div className="absolute top-6 right-6 w-14 h-14 rounded-full bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/50 flex flex-col items-center justify-center text-[10px] font-mono text-[#EAD9BE]">
                <span>N</span>
                <span className="text-[#D4AF37] font-bold">{activeAngleIndex * 90}°</span>
              </div>

              {/* Bottom Info Bar */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <p className="font-semibold text-[#FAF8F5]">
                    Simulated Surface: {perspectiveFrames[activeAngleIndex].tile}
                  </p>
                  <p className="text-[11px] text-[#FAF8F5]/70 mt-0.5">
                    {perspectiveFrames[activeAngleIndex].details}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-1 rounded bg-[#D4AF37]/20 text-[#EAD9BE] border border-[#D4AF37]/30 text-[10px] uppercase font-mono">
                    3D Mesh In-Training
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How Multi-Photo Capture Protocol Works */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="space-y-4 max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Capture Protocol
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FAF8F5]">
              How the Multi-Photo Capture Protocol Will Work
            </h2>
            <p className="text-sm sm:text-base text-[#FAF8F5]/75 font-light">
              Unlike a flat single snapshot, volumetric 3D reconstruction requires spatial parallax. Here is the 6-point capture protocol designed for homeowners and architects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {angles.map((ang) => (
              <div
                key={ang.id}
                className="p-6 rounded-2xl bg-[#1B1B1B] border border-white/10 hover:border-[#D4AF37]/50 transition-all space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#D4AF37]">
                    {ang.label}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Protocol Ready
                  </span>
                </div>

                <div className="h-32 rounded-xl bg-[#242424] border border-white/5 flex flex-col items-center justify-center p-4 text-center">
                  <svg className="w-8 h-8 text-[#C5A880] mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-xs font-semibold text-[#FAF8F5]">{ang.file}</span>
                  <span className="text-[10px] text-[#FAF8F5]/50 mt-0.5">Mock Staged Asset</span>
                </div>

                <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
                  {ang.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Architectural 3D Reconstruction Pipeline */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-3xl bg-gradient-to-br from-[#1B1B1B] to-[#121212] border border-[#D4AF37]/35 p-8 sm:p-12 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
                Technology Roadmap
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F5]">
                The AI Spatial Reconstruction Pipeline
              </h3>
              <p className="text-xs sm:text-sm text-[#FAF8F5]/70">
                A high-level view of how multiple photos transform into a fully explorable room.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-4">
              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center md:text-left">
                <span className="text-xl font-serif font-bold text-[#D4AF37]">Stage 1</span>
                <h4 className="text-sm font-bold text-[#FAF8F5]">Multi-Angle Ingestion</h4>
                <p className="text-xs text-[#FAF8F5]/65">
                  6-angle user capture uploaded and synchronized with camera extrinsic parameters.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center md:text-left">
                <span className="text-xl font-serif font-bold text-[#D4AF37]">Stage 2</span>
                <h4 className="text-sm font-bold text-[#FAF8F5]">Dense Point Cloud</h4>
                <p className="text-xs text-[#FAF8F5]/65">
                  Structure-from-Motion (SfM) calculates spatial depth, wall planes, and floor borders.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center md:text-left">
                <span className="text-xl font-serif font-bold text-[#D4AF37]">Stage 3</span>
                <h4 className="text-sm font-bold text-[#FAF8F5]">Neural Radiance Splatting</h4>
                <p className="text-xs text-[#FAF8F5]/65">
                  Tile textures mapped with true specular reflection, daylight falloff, and ambient occlusion.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center md:text-left">
                <span className="text-xl font-serif font-bold text-[#D4AF37]">Stage 4</span>
                <h4 className="text-sm font-bold text-[#FAF8F5]">Interactive 360° Walkthrough</h4>
                <p className="text-xs text-[#FAF8F5]/65">
                  Architects and homeowners explore the room dynamically from any viewpoint in web browser.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Waitlist & Early Access Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-6">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              VIP Early Access
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FAF8F5]">
              Join the TileNova 360° Private Beta
            </h2>
            <p className="text-sm text-[#FAF8F5]/75 max-w-xl mx-auto font-light">
              Be among the first architects, interior designers, and luxury homeowners to test our volumetric 3D reconstruction when private beta invites roll out.
            </p>
          </div>

          {waitlistSubmitted ? (
            <div className="p-6 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] text-sm text-[#FAF8F5] max-w-md mx-auto space-y-2">
              <p className="text-base font-bold text-[#D4AF37]">✓ You’re on the VIP Waitlist!</p>
              <p className="text-xs text-[#FAF8F5]/80">
                We’ll notify you as soon as our multi-photo neural reconstruction enters customer beta.
              </p>
              <Link
                href="/#visualizer-studio"
                className="inline-block mt-3 px-5 py-2 rounded-full text-xs uppercase tracking-wider font-bold bg-[#D4AF37] text-[#141414]"
              >
                Try Normal AI Studio Now
              </Link>
            </div>
          ) : (
            <form onSubmit={handleWaitlist} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email for 360° beta access"
                value={waitlistEmail}
                onChange={(e) => setWaitlistEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-full bg-white/10 border border-white/20 text-xs text-[#FAF8F5] placeholder-white/50 focus:outline-none focus:border-[#D4AF37]"
                required
              />
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shrink-0 transition-all cursor-pointer"
              >
                Join Waitlist
              </button>
            </form>
          )}

          <div className="pt-4">
            <Link
              href="/"
              className="text-xs text-[#C5A880] hover:text-[#FAF8F5] underline underline-offset-4 transition-colors"
            >
              ← Return to TileNova Homepage
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
