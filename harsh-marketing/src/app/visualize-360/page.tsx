"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Visualize360Page() {
  const [activeAngleIndex, setActiveAngleIndex] = useState(0);
  const [waitlistEmail, setWaitlistEmail] = useState("");
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  // 6-angle capture protocol definition
  const captureAngles = [
    { id: "north", label: "01. North Primary Wall", status: "Ready", file: "north_grand_wall.jpg", tip: "Stand at room center, capture eye-level horizontal frame" },
    { id: "east", label: "02. East Wall / Window", status: "Ready", file: "east_terrace_view.jpg", tip: "Ensure natural light sources or windows are centered" },
    { id: "south", label: "03. South Entrance Plane", status: "Ready", file: "south_foyer_arch.jpg", tip: "Capture doorways and room threshold boundary" },
    { id: "west", label: "04. West Hearth / Partition", status: "Ready", file: "west_alcove_detail.jpg", tip: "Include built-in millwork and architectural fixtures" },
    { id: "floor", label: "05. Floor Plane Overview", status: "Ready", file: "floor_boundary_map.jpg", tip: "Tilt down 45° to register full baseboard borders" },
    { id: "ceiling", label: "06. Ceiling Elevation", status: "Ready", file: "ceiling_cove_light.jpg", tip: "Tilt up 45° to register ambient light sources" },
  ];

  // Architectural perspective angles for the 3D wireframe simulator
  const perspectiveFrames = [
    {
      angle: "0° Facing North Grand Wall",
      axis: "Primary Y-Axis [0, 1, 0]",
      surface: "Calacatta Gold Italian Porcelain",
      details: "Main salon perspective showing vanishing point vector convergence, floor plane grid, and continuous baseboard mapping.",
      gridRotation: "rotateX(55deg) rotateZ(0deg)",
    },
    {
      angle: "90° Facing East Garden Terrace",
      axis: "Lateral X-Axis [1, 0, 0]",
      surface: "Calacatta Gold Italian Porcelain",
      details: "Lateral plane orientation registering ambient daylight falloff, specular reflections, and edge grout alignment.",
      gridRotation: "rotateX(55deg) rotateZ(90deg)",
    },
    {
      angle: "180° Facing South Dining Pavilion",
      axis: "Negative Y-Axis [0, -1, 0]",
      surface: "Calacatta Gold Italian Porcelain",
      details: "Transition corridor boundary showing perimeter room bounds and architectural depth calculations.",
      gridRotation: "rotateX(55deg) rotateZ(180deg)",
    },
    {
      angle: "270° Facing West Hearth & Library",
      axis: "Negative X-Axis [-1, 0, 0]",
      surface: "Calacatta Gold Italian Porcelain",
      details: "Warm ambient wall illumination vector interacting with high-gloss vitreous surface reflectivity.",
      gridRotation: "rotateX(55deg) rotateZ(270deg)",
    },
  ];

  const handleWaitlist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail) return;
    setWaitlistSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-[#FAF8F5] flex flex-col font-sans selection:bg-[#D4AF37]/25 selection:text-[#141414]">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Top Breadcrumb & Status */}
        <div className="border-b border-white/10 bg-[#171717]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#FAF8F5]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/visualization" className="hover:text-[#D4AF37] transition-colors">
                Visualization Modes
              </Link>
              <span>/</span>
              <span className="text-[#D4AF37] font-medium">360° Studio (R&D)</span>
            </div>

            <Link
              href="/visualization"
              className="text-xs font-semibold text-[#EAD9BE] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
            >
              <span>← Back to Visualization Selection</span>
            </Link>
          </div>
        </div>

        {/* Transparent R&D Disclaimer Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#D4AF37]/15 via-white/[0.03] to-[#D4AF37]/10 border border-[#D4AF37]/40 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0">
                <span className="text-[#D4AF37] text-lg font-bold">🔬</span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-sm font-bold text-[#FAF8F5]">
                    Active Research & Development Technology
                  </h4>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#EAD9BE] border border-[#D4AF37]/40">
                    Preview Protocol
                  </span>
                </div>
                <p className="text-xs text-[#FAF8F5]/75 mt-0.5 leading-relaxed">
                  360° Volumetric Room Reconstruction is currently in engineering research.
                  For immediate production visualization, please use our operational{" "}
                  <Link href="/visualize" className="text-[#D4AF37] underline font-semibold">
                    Normal AI Studio (2D)
                  </Link>.
                </p>
              </div>
            </div>

            <Link
              href="/visualize"
              className="px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shrink-0 transition-all cursor-pointer shadow-md"
            >
              Use 2D AI Studio Now
            </Link>
          </div>
        </section>

        {/* Section Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/35 text-xs text-[#D4AF37] font-mono uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span>Spatial Computing Roadmap</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-tight">
              360° Spatial Reconstruction Engine
            </h1>
            <p className="text-sm sm:text-base text-[#FAF8F5]/75 font-light leading-relaxed">
              Why settle for a single viewpoint? By uploading multiple room photos captured from varying angles,
              TileNova&apos;s planned volumetric spatial pipeline synthesizes true depth, ambient illumination,
              and seamless 360° panoramic exploration.
            </p>
          </div>
        </section>

        {/* Conceptual 360° Walkthrough Simulator (Pure CSS & SVG Geometric Architecture) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="rounded-3xl bg-[#1B1B1B] border border-[#D4AF37]/40 p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#C5A880] font-semibold">
                  Conceptual Interactive Prototype
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#FAF8F5]">
                  Multi-Perspective Volumetric Simulator
                </h3>
              </div>

              {/* Angle Switcher Controls */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
                {perspectiveFrames.map((frame, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveAngleIndex(index)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
                      activeAngleIndex === index
                        ? "bg-[#D4AF37] text-[#141414] shadow-md shadow-[#D4AF37]/20 font-bold"
                        : "bg-white/5 text-[#FAF8F5]/70 hover:bg-white/10 hover:text-white border border-white/10"
                    }`}
                  >
                    Angle {index * 90}°
                  </button>
                ))}
              </div>
            </div>

            {/* Simulated 3D Viewport (Pure CSS Perspective Wireframe, Zero Stock Photos) */}
            <div className="relative rounded-2xl overflow-hidden h-[420px] sm:h-[480px] bg-[#0E0E0E] border border-white/15 flex flex-col justify-between p-6">
              {/* Radial Glow & Architectural Grid */}
              <div
                className="absolute inset-0 opacity-15 pointer-events-none"
                style={{
                  backgroundImage: `
                    linear-gradient(to right, #D4AF37 1px, transparent 1px),
                    linear-gradient(to bottom, #D4AF37 1px, transparent 1px)
                  `,
                  backgroundSize: "40px 40px",
                }}
              />
              <div className="absolute inset-0 bg-radial from-[#D4AF37]/10 via-transparent to-black/80 pointer-events-none" />

              {/* Dynamic Perspective Isometric Chamber */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {/* 3D Coordinate Axis Vector Overlay (SVG) */}
                <svg className="w-80 h-80 text-[#D4AF37]/25" viewBox="0 0 200 200">
                  <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                  <circle cx="100" cy="100" r="55" fill="none" stroke="currentColor" strokeWidth="1" />
                  <line x1="100" y1="15" x2="100" y2="185" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                  <line x1="15" y1="100" x2="185" y2="100" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                  <circle cx="100" cy="100" r="5" fill="#D4AF37" />
                </svg>

                {/* Animated Perspective Surface Plane */}
                <div
                  className="w-64 h-48 border border-[#D4AF37]/50 rounded-xl bg-gradient-to-t from-[#D4AF37]/20 via-white/[0.04] to-transparent shadow-[0_0_40px_rgba(212,175,55,0.2)] p-4 flex flex-col justify-between transition-transform duration-700 ease-out"
                  style={{
                    transform: `perspective(400px) ${perspectiveFrames[activeAngleIndex].gridRotation}`,
                    transformOrigin: "center center",
                  }}
                >
                  <div className="flex items-center justify-between text-[10px] font-mono text-[#D4AF37]">
                    <span>VOXEL MATRIX</span>
                    <span>{perspectiveFrames[activeAngleIndex].angle}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5 opacity-70">
                    {[...Array(12)].map((_, i) => (
                      <div key={i} className="h-4 rounded-sm border border-[#D4AF37]/40 bg-[#D4AF37]/10" />
                    ))}
                  </div>
                  <div className="text-[9px] font-mono text-center text-[#EAD9BE]">
                    SURFACE: {perspectiveFrames[activeAngleIndex].surface}
                  </div>
                </div>
              </div>

              {/* Top Status & Compass */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="px-3.5 py-1.5 rounded-full bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/50 text-xs font-mono text-[#D4AF37] flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{perspectiveFrames[activeAngleIndex].angle}</span>
                </div>

                <div className="w-14 h-14 rounded-full bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/50 flex flex-col items-center justify-center text-[10px] font-mono text-[#EAD9BE]">
                  <span className="text-[#C5A880]">DIR</span>
                  <span className="text-[#D4AF37] font-bold">{activeAngleIndex * 90}°</span>
                </div>
              </div>

              {/* Bottom Information Panel */}
              <div className="relative z-10 p-4 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[#FAF8F5]">
                      Axis Coordinate: {perspectiveFrames[activeAngleIndex].axis}
                    </p>
                    <span className="text-[10px] font-mono text-[#D4AF37] px-2 py-0.5 rounded bg-[#D4AF37]/15">
                      {perspectiveFrames[activeAngleIndex].surface}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#FAF8F5]/70 mt-1 max-w-2xl leading-relaxed">
                    {perspectiveFrames[activeAngleIndex].details}
                  </p>
                </div>
                <div className="shrink-0">
                  <span className="px-3 py-1 rounded bg-[#D4AF37]/20 text-[#EAD9BE] border border-[#D4AF37]/30 text-[10px] uppercase font-mono">
                    Gaussian Splatting R&D
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Guided 6-Angle Capture Protocol */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-4 max-w-3xl mb-8">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              Capture Protocol
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F5]">
              The 6-Angle Multi-Photo Capture Protocol
            </h2>
            <p className="text-xs sm:text-sm text-[#FAF8F5]/70 leading-relaxed font-light">
              To reconstruct a room accurately without expensive LiDAR hardware, follow our standardized capture sequence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {captureAngles.map((ang) => (
              <div
                key={ang.id}
                className="p-6 rounded-2xl bg-[#1B1B1B] border border-white/10 hover:border-[#D4AF37]/50 transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#D4AF37]">
                      {ang.label}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      Protocol Stage
                    </span>
                  </div>

                  <div className="h-28 rounded-xl bg-[#111111] border border-white/5 flex flex-col items-center justify-center p-4 text-center space-y-1">
                    <svg className="w-7 h-7 text-[#C5A880]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="text-xs font-mono text-[#FAF8F5]">{ang.file}</span>
                    <span className="text-[10px] text-[#FAF8F5]/50">Guided Capture Coordinate</span>
                  </div>
                </div>

                <p className="text-xs text-[#FAF8F5]/70 leading-relaxed border-t border-white/10 pt-3">
                  {ang.tip}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Architectural 3D Reconstruction Pipeline (4 Stages) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                <p className="text-xs text-[#FAF8F5]/65 leading-relaxed">
                  6-angle user capture uploaded and synchronized with camera extrinsic parameters.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center md:text-left">
                <span className="text-xl font-serif font-bold text-[#D4AF37]">Stage 2</span>
                <h4 className="text-sm font-bold text-[#FAF8F5]">Dense Point Cloud</h4>
                <p className="text-xs text-[#FAF8F5]/65 leading-relaxed">
                  Structure-from-Motion (SfM) calculates spatial depth, wall planes, and floor borders.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center md:text-left">
                <span className="text-xl font-serif font-bold text-[#D4AF37]">Stage 3</span>
                <h4 className="text-sm font-bold text-[#FAF8F5]">Neural Radiance Splatting</h4>
                <p className="text-xs text-[#FAF8F5]/65 leading-relaxed">
                  Tile textures mapped with true specular reflection, daylight falloff, and ambient occlusion.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-center md:text-left">
                <span className="text-xl font-serif font-bold text-[#D4AF37]">Stage 4</span>
                <h4 className="text-sm font-bold text-[#FAF8F5]">Interactive Walkthrough</h4>
                <p className="text-xs text-[#FAF8F5]/65 leading-relaxed">
                  Architects and homeowners explore the room dynamically from any viewpoint in browser.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Waitlist & Early Access Section */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-6">
          <div className="space-y-3">
            <span className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">
              VIP Early Access
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#FAF8F5]">
              Join the TileNova 360° Private Beta
            </h2>
            <p className="text-sm text-[#FAF8F5]/75 max-w-xl mx-auto font-light leading-relaxed">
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
                href="/visualize"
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

          <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/visualization"
              className="text-xs font-semibold text-[#EAD9BE] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
            >
              <span>← Back to Visualization Selection</span>
            </Link>

            <div className="flex items-center gap-6 text-xs text-[#FAF8F5]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home Page
              </Link>
              <span>•</span>
              <Link href="/visualize" className="hover:text-[#D4AF37] transition-colors">
                Try Normal AI Studio Now →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
