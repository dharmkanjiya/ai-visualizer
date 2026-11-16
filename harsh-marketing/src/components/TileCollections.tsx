"use client";

import { useState } from "react";
import Link from "next/link";
import { TILE_COLLECTIONS, TileItem } from "../data/tiles";

interface TileCollectionsProps {
  onSelectTileForStudio?: (tileId: string) => void;
}

export default function TileCollections({ onSelectTileForStudio }: TileCollectionsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = [
    "All",
    "Marble",
    "Wooden",
    "Ceramic",
    "Glossy",
    "Stone",
  ] as const;

  const filteredTiles =
    activeCategory === "All"
      ? TILE_COLLECTIONS
      : TILE_COLLECTIONS.filter((tile) => tile.category === activeCategory);

  const handleTileClick = (tileId: string) => {
    if (onSelectTileForStudio) {
      onSelectTileForStudio(tileId);
    }
    const studioEl = document.getElementById("visualizer-studio");
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="collections" className="py-24 bg-[#F5F2EB] relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EADEC9] border border-[#D4AF37]/40">
            <span className="text-[11px] uppercase tracking-widest font-semibold text-[#141414]">
              Signature Surfaces
            </span>
            <span className="text-[#997738]">•</span>
            <span className="text-[11px] font-medium text-[#7C6648]">
              Harsh Marketing Catalog
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#141414] tracking-tight">
            Curated Tile Collections
          </h2>

          <p className="text-base sm:text-lg text-[#141414]/70 font-light leading-relaxed">
            From imperial Italian marble veining to warm Scandinavian oak planks and hand-glazed Moroccan ceramics. Selected for the world’s most refined spaces.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex items-center justify-center gap-2 flex-wrap pt-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider font-semibold transition-all duration-300 cursor-pointer ${
                  activeCategory === category
                    ? "bg-[#141414] text-[#FAF8F5] shadow-lg shadow-[#141414]/20 border border-[#D4AF37]"
                    : "bg-white/80 text-[#141414]/75 border border-[#E4DDD1] hover:bg-white hover:border-[#D4AF37]/50"
                }`}
              >
                {category === "All" ? "All Collections" : `${category} Tiles`}
              </button>
            ))}
          </div>
        </div>

        {/* Tiles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTiles.map((tile) => (
            <div
              key={tile.id}
              className="group relative rounded-2xl bg-white border border-[#E4DDD1] overflow-hidden shadow-[0_10px_25px_rgba(20,20,20,0.03)] hover:shadow-[0_20px_40px_rgba(212,175,55,0.12)] hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Tile Image with Luxury Hover Zoom */}
              <div className="relative h-64 overflow-hidden bg-[#242424]">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-108"
                  style={{ backgroundImage: `url(${tile.image})` }}
                />

                {/* Gradient Overlay for Readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

                {/* Category & Finish Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-[#141414]/85 text-[#FAF8F5] border border-[#D4AF37]/40 backdrop-blur-md">
                    {tile.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-[#D4AF37] text-[#141414] shadow-sm">
                    {tile.finish}
                  </span>
                </div>

                {/* Dimensions Tag at bottom of image */}
                <div className="absolute bottom-3 left-4 text-xs font-mono text-[#FAF8F5]/90 flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5 text-[#D4AF37]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  <span>{tile.dimensions}</span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-serif font-bold text-[#141414] group-hover:text-[#997738] transition-colors">
                      {tile.name}
                    </h3>
                  </div>

                  <p className="text-xs text-[#141414]/65 line-clamp-2 leading-relaxed">
                    {tile.description}
                  </p>
                </div>

                {/* Specs Box */}
                <div className="pt-3 border-t border-[#E4DDD1] space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-[#141414]/75">
                    <span className="font-medium text-[#7C6648]">Color Profile:</span>
                    <span className="font-semibold text-[#141414] text-right truncate max-w-[180px]">
                      {tile.colorTone}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#141414]/75">
                    <span className="font-medium text-[#7C6648]">Recommended For:</span>
                    <span className="font-semibold text-[#141414] text-right truncate max-w-[180px]">
                      {tile.idealFor}
                    </span>
                  </div>
                </div>

                {/* Action CTA */}
                <Link
                  href="/visualize"
                  className="w-full mt-4 py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] hover:text-[#141414] border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Visualize in Room Studio</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
