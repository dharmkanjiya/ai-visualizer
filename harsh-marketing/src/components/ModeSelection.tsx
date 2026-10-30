"use client";

import Link from "next/link";

interface ModeSelectionProps {
  onSelectNormalAI: () => void;
}

export default function ModeSelection({ onSelectNormalAI }: ModeSelectionProps) {
  return (
    <section id="modes" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      {/* Subtle luxury ambient backgrounds */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#D4AF37]/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE8DE] border border-[#D4AF37]/30">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#141414]">
              Visualization Modes
            </span>
            <span className="text-[#C5A880]">•</span>
            <span className="text-[11px] font-medium text-[#7C6648]">
              Powered by Harsh Marketing
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#141414] tracking-tight">
            Tailored AI Visualization Modes
          </h2>

          <p className="text-base sm:text-lg text-[#141414]/70 font-light leading-relaxed">
            Whether you want an instant 2D room restyle or wish to explore our upcoming 360° spatial reconstruction, TileNova delivers unmatched fidelity.
          </p>
        </div>

        {/* Two Mode Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: NORMAL AI VISUALIZATION */}
          <div className="group relative rounded-2xl bg-white border border-[#E4DDD1] p-8 sm:p-10 shadow-[0_10px_30px_rgba(20,20,20,0.04)] hover:shadow-[0_20px_45px_rgba(212,175,55,0.15)] hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between">
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-8 right-8 h-1 rounded-b bg-gradient-to-r from-[#D4AF37] to-[#C5A880] opacity-80 group-hover:opacity-100 transition-opacity" />

            <div className="space-y-6">
              {/* Card Meta & Badge */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#F3EFE6] text-[#141414] border border-[#D4AF37]/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  Active & Ready
                </span>
                <span className="text-xs uppercase tracking-widest font-mono text-[#C5A880] font-semibold">
                  MODE 01
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#141414] group-hover:text-[#997738] transition-colors">
                  Normal AI Visualization
                </h3>
                <p className="text-sm text-[#141414]/75 leading-relaxed">
                  Fast, intuitive, and photorealistic room preview using a single standard room photograph. Perfect for rapid tile trials and instant client presentations.
                </p>
              </div>

              {/* Card Visual Thumbnail */}
              <div className="relative h-48 rounded-xl overflow-hidden bg-[#141414]/5 border border-[#E4DDD1]">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/80 via-transparent to-transparent flex items-end p-4">
                  <div className="flex items-center justify-between w-full text-xs text-[#FAF8F5]">
                    <span className="font-medium">Single Perspective Restyler</span>
                    <span className="px-2 py-0.5 rounded bg-[#D4AF37]/30 text-[#EAD9BE] border border-[#D4AF37]/40 text-[10px]">
                      Instant Render
                    </span>
                  </div>
                </div>
              </div>

              {/* Required Key Features */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-semibold tracking-wider uppercase text-[#141414]/60">
                  Core Capabilities
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-[#141414]/85">
                    <div className="w-5 h-5 rounded-full bg-[#EDE8DE] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 border border-[#D4AF37]/40">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>
                      <strong className="text-[#141414]">Upload one normal room photograph:</strong> Mobile phone snaps, wide-angle interior shots, or design renders accepted seamlessly.
                    </span>
                  </li>

                  <li className="flex items-start gap-3 text-sm text-[#141414]/85">
                    <div className="w-5 h-5 rounded-full bg-[#EDE8DE] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 border border-[#D4AF37]/40">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>
                      <strong className="text-[#141414]">Preview floor and wall tile designs:</strong> Apply marble, wood, ceramic, glossy, or stone surfaces with accurate lighting.
                    </span>
                  </li>

                  <li className="flex items-start gap-3 text-sm text-[#141414]/85">
                    <div className="w-5 h-5 rounded-full bg-[#EDE8DE] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 border border-[#D4AF37]/40">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>
                      <strong className="text-[#141414]">Compare original and redesigned images:</strong> Interactive before-and-after slider to evaluate real-time transformations.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Launch Button */}
            <div className="pt-8">
              <button
                onClick={onSelectNormalAI}
                className="w-full py-4 px-6 rounded-xl font-bold uppercase tracking-wider text-xs bg-[#141414] hover:bg-[#2A2A2A] text-[#FAF8F5] border border-[#D4AF37]/40 hover:border-[#D4AF37] shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-2 group/btn cursor-pointer"
              >
                <span>Launch Normal AI Studio</span>
                <svg
                  className="w-4 h-4 text-[#D4AF37] transition-transform duration-300 group-hover/btn:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </div>

          {/* Card 2: 360° HOME VISUALIZATION */}
          <div className="group relative rounded-2xl bg-white border border-[#E4DDD1] p-8 sm:p-10 shadow-[0_10px_30px_rgba(20,20,20,0.04)] hover:shadow-[0_20px_45px_rgba(212,175,55,0.15)] hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between">
            {/* Top Accent Strip */}
            <div className="absolute top-0 left-8 right-8 h-1 rounded-b bg-gradient-to-r from-[#141414] via-[#D4AF37] to-[#141414] opacity-80 group-hover:opacity-100 transition-opacity" />

            <div className="space-y-6">
              {/* Card Meta & Badge */}
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#EAD9BE]/40 text-[#594424] border border-[#D4AF37]/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse"></span>
                  In Active R&D • Tech Preview
                </span>
                <span className="text-xs uppercase tracking-widest font-mono text-[#C5A880] font-semibold">
                  MODE 02
                </span>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#141414] group-hover:text-[#997738] transition-colors">
                  360° Home Visualization
                </h3>
                <p className="text-sm text-[#141414]/75 leading-relaxed">
                  Our next-generation spatial computing pipeline. Reconstruct entire multi-angle interior spaces into full immersive 3D walkthroughs.
                </p>
              </div>

              {/* Card Visual Thumbnail */}
              <div className="relative h-48 rounded-xl overflow-hidden bg-[#141414]/5 border border-[#E4DDD1]">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80')`,
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-[#141414]/40 to-transparent flex items-end p-4">
                  <div className="flex items-center justify-between w-full text-xs text-[#FAF8F5]">
                    <span className="font-medium">Multi-View Gaussian Splatting</span>
                    <span className="px-2 py-0.5 rounded bg-[#D4AF37]/30 text-[#EAD9BE] border border-[#D4AF37]/40 text-[10px]">
                      Spatial R&D
                    </span>
                  </div>
                </div>
              </div>

              {/* Required Key Features */}
              <div className="space-y-3 pt-2">
                <div className="text-xs font-semibold tracking-wider uppercase text-[#141414]/60">
                  Upcoming Innovation Highlights
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3 text-sm text-[#141414]/85">
                    <div className="w-5 h-5 rounded-full bg-[#EDE8DE] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 border border-[#D4AF37]/40">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>
                      <strong className="text-[#141414]">Upload multiple room photos taken from different directions:</strong> Guided multi-point capture of front, back, side walls, and elevation angles.
                    </span>
                  </li>

                  <li className="flex items-start gap-3 text-sm text-[#141414]/85">
                    <div className="w-5 h-5 rounded-full bg-[#EDE8DE] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 border border-[#D4AF37]/40">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>
                      <strong className="text-[#141414]">Future 3D room reconstruction:</strong> NeRF & Gaussian Splatting algorithms synthesize depth, occlusion, and architectural geometry.
                    </span>
                  </li>

                  <li className="flex items-start gap-3 text-sm text-[#141414]/85">
                    <div className="w-5 h-5 rounded-full bg-[#EDE8DE] flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5 border border-[#D4AF37]/40">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span>
                      <strong className="text-[#141414]">Interactive 360° room exploration:</strong> Walk through redesigned spaces virtually with seamless perspective tile transitions.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Link to Dedicated 360 Page */}
            <div className="pt-8">
              <Link
                href="/visualize-360"
                className="w-full py-4 px-6 rounded-xl font-bold uppercase tracking-wider text-xs bg-gradient-to-r from-[#EDE8DE] via-[#E4DDD1] to-[#D8CDBD] hover:from-[#E4DDD1] hover:to-[#C9BCAB] text-[#141414] border border-[#D4AF37]/40 hover:border-[#D4AF37] shadow-md hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group/btn"
              >
                <span>Explore 360° Technology & Roadmap</span>
                <svg
                  className="w-4 h-4 text-[#141414] transition-transform duration-300 group-hover/btn:translate-x-1"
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
      </div>
    </section>
  );
}
