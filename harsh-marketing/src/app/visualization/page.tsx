"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function VisualizationSelectionPage() {
  return (
    <div className="min-h-screen bg-[#141414] text-[#FAF8F5] flex flex-col font-sans selection:bg-[#D4AF37]/25 selection:text-[#141414]">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Top Breadcrumb & Return Link */}
        <div className="border-b border-white/10 bg-[#171717]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#FAF8F5]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#D4AF37] font-medium">Visualization Modes</span>
            </div>

            <Link
              href="/"
              className="text-xs font-semibold text-[#EAD9BE] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
            >
              <span>← Return to Home Page</span>
            </Link>
          </div>
        </div>

        {/* Section Header (Text-based, pure typography) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-[#D4AF37]/35 text-xs text-[#D4AF37] font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span>Visualization Studio Selection</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-tight">
              Select Your Visualization Mode
            </h1>

            <p className="text-sm sm:text-base text-[#FAF8F5]/75 font-light leading-relaxed">
              Choose the architectural AI experience tailored to your project. Restyle single-angle photographs
              with our operational 2D studio or explore our multi-angle 3D spatial reconstruction workflow.
            </p>
          </div>
        </section>

        {/* The Two Distinct Mode Cards (Pure CSS & SVG, No Stock Photos) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* CARD 1: NORMAL AI VISUALIZATION */}
            <div className="group relative rounded-3xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-8 sm:p-10 shadow-2xl hover:border-[#D4AF37]/80 hover:shadow-[0_20px_50px_rgba(212,175,55,0.15)] transition-all duration-300 flex flex-col justify-between">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-10 right-10 h-1 bg-gradient-to-r from-[#D4AF37] via-[#EAD9BE] to-[#C5A880] rounded-b opacity-80 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-6">
                {/* Meta Header */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Ready & Operational
                  </span>
                  <span className="text-xs uppercase tracking-widest font-mono text-[#D4AF37] font-bold">
                    MODE 01
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F5] group-hover:text-[#EAD9BE] transition-colors">
                    Normal AI Visualization
                  </h2>
                  <p className="text-sm text-[#FAF8F5]/75 leading-relaxed font-light">
                    Fast, intuitive single-photograph restyling. Upload any room perspective along with your custom tile sample to preview realistic floor and wall transformations.
                  </p>
                </div>

                {/* Architectural Blueprint Diagram (CSS & SVG, No Photo) */}
                <div className="relative h-48 rounded-2xl overflow-hidden bg-[#111111] border border-white/10 p-5 flex flex-col justify-between">
                  {/* Vanishing Line Overlay */}
                  <svg className="absolute inset-0 w-full h-full text-[#D4AF37]/15 pointer-events-none">
                    <line x1="0" y1="0" x2="60%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="100%" y1="0" x2="60%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="0" y1="100%" x2="60%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="100%" y1="100%" x2="60%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="60%" cy="50%" r="3" fill="#D4AF37" />
                  </svg>

                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-emerald-400" />
                      <span className="text-[11px] font-mono text-[#FAF8F5]/90 uppercase">
                        2D Single-Plane Pipeline
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#C5A880]">
                      Route: /visualize
                    </span>
                  </div>

                  {/* Wireframe Planes */}
                  <div className="grid grid-cols-2 gap-3 relative z-10">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-[#D4AF37]/30 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#D4AF37]">
                        <span>INPUT 1</span>
                        <span>ROOM</span>
                      </div>
                      <p className="text-xs font-semibold text-[#FAF8F5]">Living, Kitchen, Bath</p>
                      <p className="text-[10px] text-[#FAF8F5]/60">Perspective Auto-Calibrated</p>
                    </div>

                    <div className="p-3 rounded-xl bg-white/[0.03] border border-[#D4AF37]/30 space-y-1">
                      <div className="flex items-center justify-between text-[10px] font-mono text-[#D4AF37]">
                        <span>INPUT 2</span>
                        <span>TILE SAMPLE</span>
                      </div>
                      <p className="text-xs font-semibold text-[#FAF8F5]">Custom Swatch / Code</p>
                      <p className="text-[10px] text-[#FAF8F5]/60">Floor or Wall Target</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-[#FAF8F5]/60 relative z-10 pt-1">
                    <span>SECTOR: 1 CAMERA ANGLE</span>
                    <span className="text-[#D4AF37]">READY FOR UPLOAD</span>
                  </div>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#C5A880] block">
                    What You Can Do:
                  </span>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-[#FAF8F5]/85">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <span>
                        <strong className="text-[#FAF8F5]">Upload 1 room photograph:</strong> Mobile camera snapshot, wide interior angle, or CAD architectural render.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-[#FAF8F5]/85">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <span>
                        <strong className="text-[#FAF8F5]">Upload your custom tile sample:</strong> Photograph tile samples, showroom swatches, or catalogue pages.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-[#FAF8F5]/85">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <span>
                        <strong className="text-[#FAF8F5]">Choose target surface:</strong> Apply to Floor Tiles, Wall Tiles, or Both Floor and Wall.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Link to /visualize */}
              <div className="pt-8">
                <Link
                  href="/visualize"
                  className="w-full py-4 px-6 rounded-xl font-bold uppercase tracking-wider text-xs bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 text-[#141414] shadow-[0_0_25px_rgba(212,175,55,0.3)] transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
                >
                  <span>Launch Normal AI Studio</span>
                  <svg
                    className="w-4 h-4 text-[#141414] transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* CARD 2: 360° HOME VISUALIZATION */}
            <div className="group relative rounded-3xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-8 sm:p-10 shadow-2xl hover:border-[#D4AF37]/80 hover:shadow-[0_20px_50px_rgba(212,175,55,0.15)] transition-all duration-300 flex flex-col justify-between">
              {/* Top Accent Line */}
              <div className="absolute top-0 left-10 right-10 h-1 bg-gradient-to-r from-[#141414] via-[#D4AF37] to-[#141414] rounded-b opacity-80 group-hover:opacity-100 transition-opacity" />

              <div className="space-y-6">
                {/* Meta Header */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D4AF37]/15 text-[#EAD9BE] border border-[#D4AF37]/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                    Under Active R&D
                  </span>
                  <span className="text-xs uppercase tracking-widest font-mono text-[#D4AF37] font-bold">
                    MODE 02
                  </span>
                </div>

                {/* Title & Description */}
                <div className="space-y-2">
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#FAF8F5] group-hover:text-[#EAD9BE] transition-colors">
                    360° Home Visualization
                  </h2>
                  <p className="text-sm text-[#FAF8F5]/75 leading-relaxed font-light">
                    Volumetric spatial computing pipeline. Upload multiple photographs taken from different angles to reconstruct entire rooms into explorable 3D environments.
                  </p>
                </div>

                {/* Architectural Spatial Mesh Diagram (CSS & SVG, No Photo) */}
                <div className="relative h-48 rounded-2xl overflow-hidden bg-[#111111] border border-white/10 p-5 flex flex-col justify-between">
                  {/* Orbit / Coordinate Grid Overlay */}
                  <svg className="absolute inset-0 w-full h-full text-[#D4AF37]/15 pointer-events-none">
                    <ellipse cx="50%" cy="50%" rx="35%" ry="22%" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <ellipse cx="50%" cy="50%" rx="48%" ry="32%" fill="none" stroke="currentColor" strokeWidth="1" />
                    <line x1="50%" y1="10%" x2="50%" y2="90%" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
                    <circle cx="50%" cy="50%" r="4" fill="#D4AF37" />
                  </svg>

                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                      <span className="text-[11px] font-mono text-[#FAF8F5]/90 uppercase">
                        6-Angle Spatial Photogrammetry
                      </span>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[#C5A880]">
                      Route: /visualize-360
                    </span>
                  </div>

                  {/* 6-Axis Compass Indicators */}
                  <div className="grid grid-cols-3 gap-2 text-center relative z-10">
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <span className="text-[9px] font-mono text-[#D4AF37] block">AXIS N / S</span>
                      <span className="text-[11px] font-mono text-[#FAF8F5]">Opposite Walls</span>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <span className="text-[9px] font-mono text-[#D4AF37] block">AXIS E / W</span>
                      <span className="text-[11px] font-mono text-[#FAF8F5]">Lateral Planes</span>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <span className="text-[9px] font-mono text-[#D4AF37] block">VERTICAL</span>
                      <span className="text-[11px] font-mono text-[#FAF8F5]">Floor & Ceiling</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-mono text-[#FAF8F5]/60 relative z-10 pt-1">
                    <span>STAGE: PROTOCOL SPECIFICATION</span>
                    <span className="text-[#D4AF37]">TECHNOLOGY PREVIEW</span>
                  </div>
                </div>

                {/* Feature Checklist */}
                <div className="space-y-3 pt-2">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#C5A880] block">
                    Upcoming Innovation:
                  </span>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3 text-sm text-[#FAF8F5]/85">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <span>
                        <strong className="text-[#FAF8F5]">Multi-angle photo protocol:</strong> Guided capture of North, East, South, West, Floor, and Ceiling planes.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-[#FAF8F5]/85">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <span>
                        <strong className="text-[#FAF8F5]">Volumetric 3D reconstruction:</strong> Gaussian splatting algorithms mapping depth and natural daylight occlusions.
                      </span>
                    </li>
                    <li className="flex items-start gap-3 text-sm text-[#FAF8F5]/85">
                      <div className="w-5 h-5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 font-bold text-xs">
                        ✓
                      </div>
                      <span>
                        <strong className="text-[#FAF8F5]">Interactive 360° room walkthrough:</strong> Inspect continuous tile seams across room corners dynamically.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Action Link to /visualize-360 */}
              <div className="pt-8">
                <Link
                  href="/visualize-360"
                  className="w-full py-4 px-6 rounded-xl font-bold uppercase tracking-wider text-xs bg-white/10 hover:bg-white/15 text-[#FAF8F5] border border-[#D4AF37]/40 hover:border-[#D4AF37] shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
                >
                  <span>Explore 360° Home Studio</span>
                  <svg
                    className="w-4 h-4 text-[#D4AF37] transition-transform duration-300 group-hover/btn:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Back to Home Quick Link */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12 text-center">
          <Link
            href="/"
            className="text-xs text-[#C5A880] hover:text-[#FAF8F5] underline underline-offset-4 transition-colors"
          >
            ← Return to TileNova Homepage
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
