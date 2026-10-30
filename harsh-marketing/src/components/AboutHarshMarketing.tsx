"use client";

import Link from "next/link";

export default function AboutHarshMarketing() {
  return (
    <section id="about" className="py-24 bg-[#141414] text-[#FAF8F5] relative overflow-hidden">
      {/* Background Lighting Elements */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#D4AF37]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#D4AF37]/40 p-2 bg-[#1B1B1B] shadow-2xl">
              <div
                className="w-full h-[450px] rounded-xl bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85')`,
                }}
              />
              <div className="absolute inset-2 rounded-xl bg-gradient-to-t from-[#141414]/90 via-[#141414]/30 to-transparent" />

              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 p-5 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/35 space-y-2">
                <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-semibold block">
                  Industry Leadership
                </span>
                <p className="text-sm font-serif font-bold text-[#FAF8F5]">
                  Harsh Marketing Premier Surfaces
                </p>
                <p className="text-xs text-[#FAF8F5]/70">
                  Bringing architectural-grade ceramic, porcelain, and stone collections to top designers and discerning homeowners.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Story & Endorsement */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF8F5]/10 border border-[#D4AF37]/40 text-[#EAD9BE] text-xs font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              About TileNova
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#FAF8F5] leading-tight">
              Where Architectural Craft Meets{" "}
              <span className="bg-gradient-to-r from-[#FAF8F5] via-[#EAD9BE] to-[#D4AF37] bg-clip-text text-transparent">
                Neural Precision.
              </span>
            </h2>

            <p className="text-base text-[#FAF8F5]/80 font-light leading-relaxed">
              <strong>TileNova</strong> was born from a singular conviction: choosing floor and wall surfaces should never rely on guesswork, 4-inch sample swatches, or static brochures.
            </p>

            <p className="text-base text-[#FAF8F5]/80 font-light leading-relaxed">
              Endorsed and powered by <strong>Harsh Marketing</strong>, TileNova combines decades of deep surface curation with proprietary spatial AI algorithms. We calculate true room perspective, atmospheric lighting, and accurate grout scales to place luxury tiles precisely where they belong: inside your living space.
            </p>

            {/* Endorsement Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-4 rounded-xl bg-[#1B1B1B] border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Direct Harsh Marketing Sourcing</span>
                </div>
                <p className="text-xs text-[#FAF8F5]/70">
                  Every visualized tile corresponds to genuine production batches available through Harsh Marketing channels.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#1B1B1B] border border-white/10 space-y-1">
                <div className="flex items-center gap-2 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Professional Spec Exports</span>
                </div>
                <p className="text-xs text-[#FAF8F5]/70">
                  Generate square footage estimates and tile counts ready for architects, contractors, and installers.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/visualize-360"
                className="px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold text-[#141414] bg-[#D4AF37] hover:bg-[#EAD9BE] transition-colors"
              >
                Learn About Our 360° Vision
              </Link>
              <Link
                href="#contact"
                className="px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold text-[#FAF8F5] bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                Contact Harsh Marketing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
