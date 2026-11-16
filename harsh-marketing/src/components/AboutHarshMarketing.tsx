"use client";

import Link from "next/link";

export default function AboutHarshMarketing() {
  return (
    <section id="about" className="py-24 bg-[#141414] text-[#FAF8F5] relative overflow-hidden">
      {/* Background Ambience Lines (Pure CSS) */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-[#D4AF37]/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#C5A880]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Brand Story & Authority */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.04] border border-[#D4AF37]/40 text-[#EAD9BE] text-xs font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span>Introduction to TileNova</span>
              <span className="text-white/30">•</span>
              <span className="text-[#C5A880]">Harsh Marketing</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#FAF8F5] leading-tight">
              Where Architectural Craft Meets{" "}
              <span className="bg-gradient-to-r from-[#FAF8F5] via-[#EAD9BE] to-[#D4AF37] bg-clip-text text-transparent">
                Neural Precision.
              </span>
            </h2>

            <p className="text-base text-[#FAF8F5]/80 font-light leading-relaxed">
              <strong>TileNova</strong> is an independent AI-powered tile and interior visualization software
              engineered for architects, interior designers, developers, and homeowners.
              Endorsed and powered by the surface distribution authority of <strong>Harsh Marketing</strong>.
            </p>

            <p className="text-base text-[#FAF8F5]/80 font-light leading-relaxed">
              For decades, selecting high-end floor and wall tiles has relied on tiny physical sample chips or
              imagination. TileNova solves this by applying neural perspective projection to real room photography,
              calculating vanishing lines, ambient lighting, and true tile dimensions so you can see exactly how
              materials live in your space before making a purchase.
            </p>

            {/* Core Architectural Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                <div className="flex items-center gap-2.5 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Harsh Marketing Sourcing</span>
                </div>
                <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
                  Every visualized specification corresponds to authentic production batches and material grades
                  distributed by Harsh Marketing.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-white/[0.03] border border-white/10 space-y-2">
                <div className="flex items-center gap-2.5 text-[#D4AF37] text-xs font-bold uppercase tracking-wider">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Contractor Spec Exports</span>
                </div>
                <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
                  Export accurate square footages, tile counts, and grout widths directly to contractors and
                  installers for streamlined execution.
                </p>
              </div>
            </div>

            {/* Navigation Actions */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/visualization"
                className="px-6 py-3 rounded-full text-xs uppercase tracking-wider font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 transition-all shadow-[0_0_20px_rgba(212,175,55,0.25)] cursor-pointer"
              >
                Start Visualizing
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold text-[#FAF8F5] bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                Contact Harsh Marketing
              </Link>
            </div>
          </div>

          {/* Right Column: Architectural Certification & Standards Showcase (Pure CSS & SVG) */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl p-6 sm:p-8 bg-[#1A1A1A] border border-[#D4AF37]/35 shadow-2xl space-y-6">
              {/* Badge Header */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                  Surface Authority • Harsh Marketing
                </span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#EAD9BE]">
                  Est. Industry Standard
                </span>
              </div>

              {/* Specification Checklist */}
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#D4AF37] text-xs font-bold">1</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#FAF8F5]">Authentic Material Grades</h4>
                    <p className="text-xs text-[#FAF8F5]/65 mt-0.5 leading-relaxed">
                      Italian porcelain, polished marble slabs, glazed ceramics, and sintered stone textures.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#D4AF37] text-xs font-bold">2</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#FAF8F5]">Accurate Seam & Grout Ratios</h4>
                    <p className="text-xs text-[#FAF8F5]/65 mt-0.5 leading-relaxed">
                      Calibrated grout joint simulation (1.5mm to 3.0mm) matching architectural codes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-md bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[#D4AF37] text-xs font-bold">3</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-[#FAF8F5]">Dual-Surface Independence</h4>
                    <p className="text-xs text-[#FAF8F5]/65 mt-0.5 leading-relaxed">
                      Independent plane masking for floor tiles, accent wall tiles, or full room transformations.
                    </p>
                  </div>
                </div>
              </div>

              {/* Callout Quote Box */}
              <div className="p-4 rounded-xl bg-white/[0.02] border-l-2 border-[#D4AF37] space-y-1">
                <p className="text-xs italic text-[#FAF8F5]/85">
                  &ldquo;TileNova transforms the consultation workflow. Clients see exact tile scale and finish in their space before committing to installation.&rdquo;
                </p>
                <p className="text-[11px] text-[#D4AF37] font-semibold">
                  — Harsh Marketing Surface Team
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
