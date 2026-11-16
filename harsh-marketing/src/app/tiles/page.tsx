"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TILE_COLLECTIONS } from "@/data/tiles";

export default function TileCataloguePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["All", "Marble", "Wooden", "Ceramic", "Glossy", "Stone"] as const;

  const filteredTiles = useMemo(() => {
    return TILE_COLLECTIONS.filter((tile) => {
      const matchesCategory =
        selectedCategory === "All" || tile.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        tile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tile.colorTone.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tile.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tile.idealFor.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141414] flex flex-col font-sans selection:bg-[#D4AF37]/25 selection:text-[#141414]">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Top Breadcrumb & Status */}
        <div className="border-b border-[#E4DDD1] bg-[#F5F2EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#141414]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#D4AF37] font-semibold">Tile Catalogue</span>
            </div>

            <Link
              href="/visualization"
              className="text-xs font-semibold text-[#141414] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
            >
              <span>Explore AI Visualizer →</span>
            </Link>
          </div>
        </div>

        {/* Header Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE8DE] border border-[#D4AF37]/40 text-xs text-[#141414] font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span>Harsh Marketing Surface Registry</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#141414] tracking-tight">
              Architectural Tile Catalogue
            </h1>

            <p className="text-sm sm:text-base text-[#141414]/75 font-light leading-relaxed">
              Explore technical specifications, material finishes, and calibrated dimensions for our curated
              tile collections. Designed for architects and specifiers with zero image clutter.
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="mt-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 pt-6 border-t border-[#E4DDD1]">
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#141414] text-[#FAF8F5] shadow-md border border-[#D4AF37]"
                      : "bg-white text-[#141414]/80 border border-[#E4DDD1] hover:border-[#D4AF37]/50 hover:bg-[#EDE8DE]"
                  }`}
                >
                  {cat === "All" ? "All Categories" : `${cat} Tiles`}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="w-full md:w-72">
              <input
                type="text"
                placeholder="Search by finish, name, tone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#E4DDD1] text-xs text-[#141414] placeholder-[#141414]/40 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        </section>

        {/* Text-Based Specifications Grid (Zero Stock Photos) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTiles.map((tile) => (
              <div
                key={tile.id}
                className="rounded-2xl bg-white border border-[#E4DDD1] p-6 shadow-sm hover:shadow-lg hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  {/* Category & Finish Badges */}
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#141414] text-[#FAF8F5] border border-[#D4AF37]/40">
                      {tile.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider bg-[#EDE8DE] text-[#141414] border border-[#D4AF37]/30">
                      Finish: {tile.finish}
                    </span>
                  </div>

                  {/* Tile Name & Description */}
                  <div className="space-y-1.5">
                    <h3 className="text-xl font-serif font-bold text-[#141414]">
                      {tile.name}
                    </h3>
                    <p className="text-xs text-[#141414]/70 leading-relaxed">
                      {tile.description}
                    </p>
                  </div>

                  {/* Technical Specifications Matrix */}
                  <div className="pt-3 border-t border-[#E4DDD1] space-y-2 text-xs font-mono">
                    <div className="flex items-center justify-between text-[#141414]/75">
                      <span className="font-sans text-[11px] text-[#7C6648]">Dimensions:</span>
                      <span className="font-bold text-[#141414]">{tile.dimensions}</span>
                    </div>
                    <div className="flex items-center justify-between text-[#141414]/75">
                      <span className="font-sans text-[11px] text-[#7C6648]">Color Profile:</span>
                      <span className="text-right truncate max-w-[170px]">{tile.colorTone}</span>
                    </div>
                    <div className="flex items-center justify-between text-[#141414]/75">
                      <span className="font-sans text-[11px] text-[#7C6648]">Application:</span>
                      <span className="text-right truncate max-w-[170px] font-sans">{tile.idealFor}</span>
                    </div>
                  </div>
                </div>

                {/* Action Link to Visualizer */}
                <div className="pt-4 border-t border-[#E4DDD1]">
                  <Link
                    href="/visualize"
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>Visualize in Normal AI Studio</span>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredTiles.length === 0 && (
            <div className="text-center py-16 p-8 rounded-2xl bg-white border border-[#E4DDD1] max-w-md mx-auto space-y-3">
              <p className="text-base font-semibold text-[#141414]">No tile specifications match your filter.</p>
              <button
                onClick={() => {
                  setSelectedCategory("All");
                  setSearchQuery("");
                }}
                className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#141414] text-[#FAF8F5]"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
