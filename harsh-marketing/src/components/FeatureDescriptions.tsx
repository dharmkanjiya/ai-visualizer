"use client";

import Link from "next/link";

export default function FeatureDescriptions() {
  const features = [
    {
      id: "normal-ai",
      title: "Normal AI Visualization",
      subtitle: "2D Single-Photo Studio",
      route: "/visualize",
      badge: "Production Ready",
      badgeColor: "bg-emerald-500/10 text-emerald-800 border-emerald-500/30",
      description:
        "Upload a single photograph of your living room, kitchen, bath, or hallway. Pair it with your chosen tile photo or design. Our neural perspective engine maps vanishing lines and applies your tiles to floor, wall, or both planes.",
      highlights: [
        "Upload room photo (JPG, PNG, WEBP)",
        "Independent tile photo / sample upload",
        "Surface selector: Floor, Wall, or Both",
        "Instant perspective preview generation",
      ],
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
      ctaText: "Launch Normal AI Studio",
    },
    {
      id: "spatial-360",
      title: "360° Spatial Reconstruction",
      subtitle: "Multi-Angle 3D Workflow",
      route: "/visualize-360",
      badge: "Under Active R&D",
      badgeColor: "bg-amber-500/10 text-amber-800 border-amber-500/30",
      description:
        "Capture your room from multiple vantage points with our guided 6-angle capture protocol. Explores our transparent roadmap toward volumetric 3D reconstruction, point-cloud mesh generation, and interactive panoramic room walk-throughs.",
      highlights: [
        "6-angle multi-photo capture workflow",
        "Room perimeter & elevation alignment",
        "Photogrammetry point-cloud pipeline",
        "Transparent development milestones",
      ],
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
        </svg>
      ),
      ctaText: "Explore 360° Studio",
    },
    {
      id: "tile-catalogue",
      title: "Architectural Tile Catalogue",
      subtitle: "Curated Specifications",
      route: "/tiles",
      badge: "Specifications Library",
      badgeColor: "bg-blue-500/10 text-blue-800 border-blue-500/30",
      description:
        "Browse the curated Harsh Marketing surface registry with zero image clutter. Filter by Italian Marble, Scandinavian Wood Planks, Glazed Ceramics, High-Gloss Porcelain, and Natural Stone with dimensions and finishes.",
      highlights: [
        "Technical dimensions & thickness codes",
        "Finish profiles: Polished, Silk, Matte",
        "Direct Harsh Marketing production references",
        "Direct link into Room Visualizer",
      ],
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      ),
      ctaText: "Browse Tile Catalogue",
    },
    {
      id: "my-designs",
      title: "My Designs & Projects",
      subtitle: "Workspace & Spec Exports",
      route: "/my-designs",
      badge: "Project Workspace",
      badgeColor: "bg-purple-500/10 text-purple-800 border-purple-500/30",
      description:
        "Manage multiple room visualizer sessions in one organized workspace. Save custom surface pairings, compare finishes, and export contractor-ready material sheets with square footage calculations.",
      highlights: [
        "Saved room visualizer projects",
        "Side-by-side surface comparisons",
        "Calculated square foot estimates",
        "Contractor export summaries",
      ],
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
        </svg>
      ),
      ctaText: "View My Designs",
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      {/* Decorative Gold Dividers */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE8DE] border border-[#D4AF37]/30">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#141414]">
              Software Architecture
            </span>
            <span className="text-[#C5A880]">•</span>
            <span className="text-[11px] font-medium text-[#7C6648]">
              Multi-Page Capabilities
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#141414] tracking-tight">
            TileNova Software Capabilities
          </h2>

          <p className="text-base sm:text-lg text-[#141414]/70 font-light leading-relaxed">
            Every feature is organized into dedicated, high-performance pages designed for precision visualization,
            material selection, and project execution.
          </p>
        </div>

        {/* Feature Cards Grid (2x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group rounded-2xl bg-white border border-[#E4DDD1] p-8 shadow-[0_10px_25px_rgba(20,20,20,0.03)] hover:shadow-[0_20px_40px_rgba(212,175,55,0.12)] hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Header: Icon, Subtitle, Badge */}
                <div className="flex items-start justify-between gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#D4AF37]/40 flex items-center justify-center shadow-inner group-hover:bg-[#EDE8DE] transition-colors">
                    {feature.icon}
                  </div>
                  <span className={`text-[10px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full border ${feature.badgeColor}`}>
                    {feature.badge}
                  </span>
                </div>

                {/* Title & Subtitle */}
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#141414] group-hover:text-[#997738] transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-xs uppercase tracking-wider font-mono text-[#D4AF37]">
                    {feature.subtitle}
                  </p>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed">
                  {feature.description}
                </p>

                {/* Highlights List */}
                <div className="pt-2 border-t border-[#E4DDD1] space-y-2">
                  {feature.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs text-[#141414]/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-8">
                <Link
                  href={feature.route}
                  className="w-full py-3 px-5 rounded-xl text-xs font-bold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm group-hover:shadow"
                >
                  <span>{feature.ctaText}</span>
                  <svg className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Global Visualization Call to Action Banner */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-[#141414] via-[#1C1C1C] to-[#141414] border border-[#D4AF37]/40 p-8 sm:p-12 text-center text-[#FAF8F5] shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-mono text-[#EAD9BE] border border-[#D4AF37]/30">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span>Multi-Page Software Platform</span>
            </div>

            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold">
              Ready to restyle your room in seconds?
            </h3>

            <p className="text-sm text-[#FAF8F5]/80 font-light max-w-xl mx-auto leading-relaxed">
              Experience the future of architectural surface visualization. Choose between our single-photo
              Normal AI Studio or explore our multi-angle 360° spatial reconstruction workflow.
            </p>

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/visualization"
                className="w-full sm:w-auto px-8 py-4 rounded-full text-xs uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-all duration-300 cursor-pointer"
              >
                Select Visualization Mode
              </Link>
              <Link
                href="/tiles"
                className="w-full sm:w-auto px-8 py-4 rounded-full text-xs uppercase tracking-wider font-semibold text-[#FAF8F5] bg-white/10 hover:bg-white/20 border border-white/20 transition-all duration-300 cursor-pointer"
              >
                Explore Tile Library
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
