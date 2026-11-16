"use client";

import Link from "next/link";

interface HowItWorksProps {
  onStartVisualizing?: () => void;
}

export default function HowItWorks({ onStartVisualizing }: HowItWorksProps) {
  const steps = [
    {
      number: "01",
      title: "Upload Room Photo",
      description:
        "Take a photo of your living room, kitchen, bath, or hallway with your phone, or upload an architectural interior render.",
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      tip: "Works best with clear view of the floor or primary wall plane.",
    },
    {
      number: "02",
      title: "Choose Your Tiles",
      description:
        "Explore Harsh Marketing’s curated library of Italian marble, textured wood planks, handcrafted ceramics, and natural stones.",
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      ),
      tip: "Filter by finish: Polished Glossy, Honed Silk, or Matte.",
    },
    {
      number: "03",
      title: "Visualize Your Space",
      description:
        "TileNova’s neural perspective engine projects the selected tiles into your room, computing shadows, reflections, and vanishing lines.",
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      tip: "Use the interactive slider to inspect before-and-after nuances.",
    },
    {
      number: "04",
      title: "Save Your Design",
      description:
        "Save your custom room visualization, inspect calculated tile dimensions, and share high-resolution spec sheets directly with contractors.",
      icon: (
        <svg className="w-6 h-6 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
        </svg>
      ),
      tip: "Export complete material codes for easy ordering through Harsh Marketing.",
    },
  ];

  const handleScrollToStudio = () => {
    if (onStartVisualizing) {
      onStartVisualizing();
    } else {
      const el = document.getElementById("visualizer-studio");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section id="how-it-works" className="py-24 bg-[#FAF8F5] relative overflow-hidden">
      {/* Background Subtle Ambience */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#D4AF37]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE8DE] border border-[#D4AF37]/30">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#141414]">
              Seamless Workflow
            </span>
            <span className="text-[#C5A880]">•</span>
            <span className="text-[11px] font-medium text-[#7C6648]">
              Effortless 4-Step Process
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#141414] tracking-tight">
            How TileNova Works
          </h2>

          <p className="text-base sm:text-lg text-[#141414]/70 font-light leading-relaxed">
            Architectural interior visualization made effortless. Experience the four intuitive steps from raw photo to refined luxury space.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="group relative rounded-2xl bg-white border border-[#E4DDD1] p-8 shadow-[0_10px_25px_rgba(20,20,20,0.03)] hover:shadow-[0_20px_35px_rgba(212,175,55,0.12)] hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Step Header with Icon & Big Number */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-[#D4AF37]/40 flex items-center justify-center shadow-inner group-hover:bg-[#EDE8DE] transition-colors">
                    {step.icon}
                  </div>
                  <span className="text-3xl font-serif font-bold text-[#D4AF37]/40 group-hover:text-[#D4AF37] transition-colors">
                    {step.number}
                  </span>
                </div>

                {/* Step Title & Description */}
                <div className="space-y-2">
                  <h3 className="text-xl font-serif font-bold text-[#141414] group-hover:text-[#997738] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#141414]/75 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Tip Badge */}
              <div className="mt-6 pt-4 border-t border-[#E4DDD1] text-[11px] text-[#7C6648] bg-[#F5F2EB]/50 p-2.5 rounded-lg border border-[#D4AF37]/20">
                <span className="font-semibold text-[#141414]">Pro Tip: </span>
                {step.tip}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 rounded-2xl bg-gradient-to-r from-[#141414] via-[#1B1B1B] to-[#141414] border border-[#D4AF37]/35 p-8 sm:p-12 text-center text-[#FAF8F5] shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold">
              Ready to restyle your room in seconds?
            </h3>
            <p className="text-sm text-[#FAF8F5]/80 font-light">
              No software installations or complex CAD knowledge needed. Try our single-photo Normal AI studio now.
            </p>
            <div className="pt-2">
              <Link
                href="/visualization"
                className="inline-block px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shadow-[0_0_25px_rgba(212,175,55,0.35)] transition-all duration-300 cursor-pointer"
              >
                Launch Visualizer Studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
