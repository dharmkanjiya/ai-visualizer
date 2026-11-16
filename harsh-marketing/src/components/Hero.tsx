"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 overflow-hidden bg-[#121212]"
    >
      {/* Architectural Background Grid & Ambient Lighting (Pure CSS, No Photos) */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Subtle Architectural Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #D4AF37 1px, transparent 1px),
              linear-gradient(to bottom, #D4AF37 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
          }}
        />

        {/* Radial Gold Gradients for Depth */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-b from-[#D4AF37]/15 to-transparent blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-10 w-96 h-96 bg-[#C5A880]/10 blur-[100px] rounded-full" />
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-[#D4AF37]/5 blur-[90px] rounded-full" />

        {/* Top/Bottom Edge Fades */}
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#121212] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121212] to-transparent" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Typography & Navigation CTA */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Endorsement & Brand Authority Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] backdrop-blur-md border border-[#D4AF37]/35 shadow-[0_0_20px_rgba(212,175,55,0.12)]">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-xs uppercase tracking-widest text-[#EAD9BE] font-semibold">
                TileNova AI
              </span>
              <span className="text-white/30">•</span>
              <span className="text-xs tracking-wider text-[#C5A880] font-medium">
                Powered by Harsh Marketing
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.12]">
                Your Dream Home,{" "}
                <span className="block mt-2 bg-gradient-to-r from-[#FAF8F5] via-[#EAD9BE] to-[#D4AF37] bg-clip-text text-transparent">
                  Reimagined.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#FAF8F5]/80 font-light max-w-xl leading-relaxed">
                Experience your favorite floor and wall tiles in your own space with AI-powered visualization.
                An independent interior visualization software endorsed by Harsh Marketing.
              </p>
            </div>

            {/* Official Brand Tagline Bar */}
            <div className="inline-flex items-center gap-3 sm:gap-4 text-xs tracking-[0.25em] uppercase text-[#D4AF37] font-semibold border-l-2 border-[#D4AF37]/70 pl-4 py-1.5 bg-white/[0.02] rounded-r-lg">
              <span>Visualize</span>
              <span className="text-[#C5A880]/60">•</span>
              <span>Transform</span>
              <span className="text-[#C5A880]/60">•</span>
              <span>Experience</span>
            </div>

            {/* Navigation Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                href="/visualization"
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shadow-[0_8px_30px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
              >
                <span>Start Visualizing</span>
                <svg
                  className="w-4 h-4 text-[#141414] transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>

              <Link
                href="/tiles"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-xs uppercase tracking-wider font-semibold text-[#FAF8F5] bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 hover:border-[#D4AF37]/50 backdrop-blur-sm transition-all duration-300"
              >
                <span>View Tile Catalogue</span>
                <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>

            {/* Key Software Capabilities / Trust Pillars */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">500+</p>
                <p className="text-[11px] sm:text-xs text-[#FAF8F5]/70 uppercase tracking-wider">
                  Curated Tile Specs
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">99.8%</p>
                <p className="text-[11px] sm:text-xs text-[#FAF8F5]/70 uppercase tracking-wider">
                  Plane Alignment
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37]">100%</p>
                <p className="text-[11px] sm:text-xs text-[#FAF8F5]/70 uppercase tracking-wider">
                  Private Uploads
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural CSS Geometric Showcase (Pure CSS & SVG, No Stock Photos) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-[#D4AF37]/40 via-white/10 to-[#D4AF37]/20 shadow-[0_25px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm">
              <div className="relative rounded-[14px] overflow-hidden bg-[#181818] border border-[#D4AF37]/20 p-6 sm:p-8 space-y-6">
                {/* Header Bar of Interactive Blueprint Card */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-mono tracking-wider text-[#FAF8F5] uppercase">
                      Neural Engine Matrix
                    </span>
                  </div>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#EAD9BE] border border-[#D4AF37]/30">
                    Status: Active
                  </span>
                </div>

                {/* CSS Isometric Perspective Chamber */}
                <div className="relative h-60 rounded-xl bg-[#111111] border border-white/10 overflow-hidden flex items-center justify-center">
                  {/* Perspective Vanishing Lines (SVG) */}
                  <svg
                    className="absolute inset-0 w-full h-full text-[#D4AF37]/20 pointer-events-none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <line x1="0" y1="0" x2="50%" y2="45%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="100%" y1="0" x2="50%" y2="45%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="0" y1="100%" x2="50%" y2="45%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <line x1="100%" y1="100%" x2="50%" y2="45%" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="50%" cy="45%" r="4" fill="#D4AF37" />
                  </svg>

                  {/* Simulated 3D Floor Perspective Grid */}
                  <div
                    className="w-48 h-32 border border-[#D4AF37]/40 rounded-lg bg-gradient-to-t from-[#D4AF37]/15 via-white/[0.02] to-transparent shadow-[0_0_30px_rgba(212,175,55,0.15)] flex flex-col justify-between p-3"
                    style={{
                      transform: "perspective(300px) rotateX(45deg)",
                      transformOrigin: "bottom center",
                    }}
                  >
                    <div className="flex items-center justify-between text-[9px] font-mono text-[#D4AF37]/80">
                      <span>PLANE: 01</span>
                      <span>FLOOR GRID</span>
                    </div>
                    <div className="grid grid-cols-4 gap-1.5 opacity-60">
                      {[...Array(8)].map((_, i) => (
                        <div key={i} className="h-3 rounded-sm border border-[#D4AF37]/30 bg-[#D4AF37]/10" />
                      ))}
                    </div>
                    <div className="text-[8px] font-mono text-center text-[#EAD9BE]/70">
                      SURFACE MAPPED • 120×240 CM
                    </div>
                  </div>

                  {/* Floating Dimension Tag */}
                  <div className="absolute top-3 left-3 px-2 py-1 rounded bg-[#181818]/90 border border-white/10 text-[10px] font-mono text-[#FAF8F5]/80">
                    Vanishing Point: (0.50, 0.45)
                  </div>
                  <div className="absolute bottom-3 right-3 px-2 py-1 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[10px] font-mono text-[#EAD9BE]">
                    Grout Scale: 2.0 mm
                  </div>
                </div>

                {/* Applied Tile Specification Panel */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#C5A880] uppercase tracking-wider font-semibold">
                      Selected Surface Profile
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#FAF8F5] font-mono border border-[#D4AF37]/30">
                      Italian Calacatta Gold
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-[#FAF8F5]/80 font-mono">
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <span className="text-[#C5A880]/70 text-[10px] block">Finish:</span>
                      <span>Mirror Polished</span>
                    </div>
                    <div className="p-2 rounded-lg bg-white/[0.03] border border-white/5">
                      <span className="text-[#C5A880]/70 text-[10px] block">Dimensions:</span>
                      <span>1200 × 2400 mm</span>
                    </div>
                  </div>

                  {/* Rendering Status Progress Bar */}
                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-[#FAF8F5]/60">Perspective Synthesis:</span>
                      <span className="text-[#D4AF37]">Ready for Upload</span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] rounded-full" />
                    </div>
                  </div>
                </div>

                {/* Sub-CTA Link */}
                <Link
                  href="/visualization"
                  className="w-full py-2.5 rounded-xl text-center text-xs font-bold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] transition-colors block cursor-pointer"
                >
                  Open Visualization Modes
                </Link>
              </div>
            </div>

            {/* Subtle Floating Feature Badge */}
            <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-[#1E1E1E] border border-[#D4AF37]/35 shadow-2xl">
              <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 flex items-center justify-center text-[#D4AF37]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#FAF8F5]">Perspective Calibration</p>
                <p className="text-[10px] text-[#C5A880]">Real vanishing line detection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
