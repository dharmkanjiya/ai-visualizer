"use client";

import Link from "next/link";

interface HeroProps {
  onStartVisualizing: () => void;
}

export default function Hero({ onStartVisualizing }: HeroProps) {
  const scrollToModes = () => {
    const el = document.getElementById("modes");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      onStartVisualizing();
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-[#141414]"
    >
      {/* Background Luxury Interior with Dark Vignette & Gold Overlays */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat transition-transform duration-1000 scale-105"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2000&q=85')`,
          }}
        />
        {/* Multilayered Luxury Gradients: Warm Charcoal to Beige and Subtle Gold */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/95 via-[#141414]/80 to-[#141414]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-[#141414]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#D4AF37]/15 via-transparent to-transparent" />
      </div>

      {/* Decorative Golden Geometric Accents */}
      <div className="absolute top-1/4 right-10 w-96 h-96 rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#C5A880]/5 blur-3xl pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Endorsement & Tagline Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#FAF8F5]/10 backdrop-blur-md border border-[#D4AF37]/35 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              <span className="text-xs uppercase tracking-widest text-[#EAD9BE] font-semibold">
                TileNova AI Platform
              </span>
              <span className="text-white/30">•</span>
              <span className="text-xs tracking-wider text-[#C5A880] font-medium">
                Powered by Harsh Marketing
              </span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#FAF8F5] tracking-tight leading-[1.15]">
                Your Dream Home,{" "}
                <span className="block mt-2 bg-gradient-to-r from-[#FAF8F5] via-[#EAD9BE] to-[#D4AF37] bg-clip-text text-transparent">
                  Reimagined.
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-[#FAF8F5]/80 font-light max-w-xl leading-relaxed">
                Experience your favorite floor and wall tiles in your own space with AI-powered visualization.
              </p>
            </div>

            {/* Brand Tagline Display */}
            <div className="flex items-center gap-4 text-xs tracking-[0.25em] uppercase text-[#D4AF37] font-semibold border-l-2 border-[#D4AF37]/60 pl-4 py-1">
              <span>Visualize</span>
              <span className="text-[#C5A880]/50">•</span>
              <span>Transform</span>
              <span className="text-[#C5A880]/50">•</span>
              <span>Experience</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <button
                onClick={scrollToModes}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full text-sm uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shadow-[0_10px_35px_rgba(212,175,55,0.35)] transition-all duration-300 hover:scale-[1.02] cursor-pointer"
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
              </button>

              <Link
                href="/#collections"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm uppercase tracking-wider font-semibold text-[#FAF8F5] bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#D4AF37]/50 backdrop-blur-sm transition-all duration-300"
              >
                <span>Explore Tile Catalogue</span>
              </Link>
            </div>

            {/* Key Quality Pillars */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10">
              <div>
                <p className="text-2xl font-serif font-bold text-[#D4AF37]">500+</p>
                <p className="text-xs text-[#FAF8F5]/70 uppercase tracking-wider mt-1">Curated Tiles</p>
              </div>
              <div>
                <p className="text-2xl font-serif font-bold text-[#D4AF37]">99.8%</p>
                <p className="text-xs text-[#FAF8F5]/70 uppercase tracking-wider mt-1">Plane Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-serif font-bold text-[#D4AF37]">Instant</p>
                <p className="text-xs text-[#FAF8F5]/70 uppercase tracking-wider mt-1">Photo Preview</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Luxury Room Showcase Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl p-1 bg-gradient-to-b from-[#D4AF37]/40 via-white/10 to-[#D4AF37]/20 shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-sm">
              <div className="relative rounded-[14px] overflow-hidden bg-[#1B1B1B]">
                {/* Hero Room Showcase Image */}
                <div
                  className="w-full h-[420px] sm:h-[480px] bg-cover bg-center transition-all duration-700"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85')`,
                  }}
                />

                {/* Overlaid Spatial Mapping UI */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30 pointer-events-none" />

                {/* Scanning Plane Indicator */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between pointer-events-none">
                  <div className="px-3 py-1.5 rounded-md bg-[#141414]/85 backdrop-blur-md border border-[#D4AF37]/40 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="text-[11px] font-mono tracking-wider text-[#FAF8F5] uppercase">
                      TileNova Surface AI • Active
                    </span>
                  </div>
                  <div className="px-2.5 py-1 rounded bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#EAD9BE] text-[10px] font-mono">
                    Floor: 320 sq.ft
                  </div>
                </div>

                {/* Floating Architectural Detail Card */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/30 shadow-2xl space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#C5A880] uppercase tracking-wider font-semibold">
                      Applied Surface
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#FAF8F5] font-medium border border-[#D4AF37]/30">
                      Italian Calacatta Gold
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-[#FAF8F5]/80 pt-1">
                    <span>Finish: High-Gloss Mirror</span>
                    <span>Tile: 120 × 240 cm</span>
                  </div>

                  {/* Visual Comparison Mini Bar */}
                  <div className="pt-2 flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
                      <div className="w-[85%] h-full bg-gradient-to-r from-[#C5A880] to-[#D4AF37]" />
                    </div>
                    <span className="text-[10px] text-[#D4AF37] font-mono">AI Render: 100%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle floating badge */}
            <div className="absolute -bottom-5 -right-5 hidden sm:flex items-center gap-3 p-3.5 rounded-xl bg-[#1B1B1B] border border-[#D4AF37]/40 shadow-2xl">
              <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37]">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#FAF8F5]">Real-time Lighting</p>
                <p className="text-[10px] text-[#C5A880]">Reflections & Shadows Mapped</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
