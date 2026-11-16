"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface ProjectItem {
  id: string;
  projectName: string;
  roomType: string;
  dateCreated: string;
  floorTile: string;
  wallTile: string;
  areaSqFt: number;
  tileCount: number;
  status: "Draft" | "Approved" | "Spec Exported";
}

export default function MyDesignsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([
    {
      id: "proj-1",
      projectName: "Penthouse Master Living",
      roomType: "Living Room",
      dateCreated: "2026-11-12",
      floorTile: "Calacatta Gold Supreme (120×240 cm)",
      wallTile: "Accent Feature Wall (Polished)",
      areaSqFt: 480,
      tileCount: 38,
      status: "Spec Exported",
    },
    {
      id: "proj-2",
      projectName: "Executive Master Ensuite",
      roomType: "Bathroom",
      dateCreated: "2026-11-10",
      floorTile: "Royal Statuario Imperial (80×160 cm)",
      wallTile: "Nero Marquina Velvet (60×120 cm)",
      areaSqFt: 220,
      tileCount: 26,
      status: "Approved",
    },
    {
      id: "proj-3",
      projectName: "Contemporary Kitchen Island & Foyer",
      roomType: "Kitchen & Hallway",
      dateCreated: "2026-11-05",
      floorTile: "Scandinavian White Oak (20×120 cm)",
      wallTile: "Subway Ceramic Pearl White",
      areaSqFt: 340,
      tileCount: 65,
      status: "Draft",
    },
  ]);

  const [notification, setNotification] = useState<string | null>(null);

  const handleExport = (projectName: string) => {
    setNotification(`Specification sheet exported for "${projectName}". Ready for Harsh Marketing dealer order.`);
    setTimeout(() => setNotification(null), 4000);
  };

  const handleDelete = (id: string) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141414] flex flex-col font-sans selection:bg-[#D4AF37]/25 selection:text-[#141414]">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Top Breadcrumb */}
        <div className="border-b border-[#E4DDD1] bg-[#F5F2EB]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#141414]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[#D4AF37] font-semibold">My Designs & Projects</span>
            </div>

            <Link
              href="/visualization"
              className="text-xs font-semibold text-[#141414] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
            >
              <span>+ Start New Visualization</span>
            </Link>
          </div>
        </div>

        {/* Section Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#E4DDD1]">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE8DE] border border-[#D4AF37]/40 text-xs text-[#141414] font-semibold uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                <span>Client Project Workspace</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#141414] tracking-tight">
                My Saved Designs
              </h1>
              <p className="text-sm sm:text-base text-[#141414]/75 font-light">
                Manage your saved room projects, review calculated square footages, and export specification sheets.
              </p>
            </div>

            <Link
              href="/visualization"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shadow-md transition-all cursor-pointer shrink-0"
            >
              <span>+ New Project</span>
            </Link>
          </div>

          {/* Toast Notification */}
          {notification && (
            <div className="mt-6 p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-900 text-xs font-semibold flex items-center justify-between animate-fadeIn">
              <span>{notification}</span>
              <button onClick={() => setNotification(null)} className="text-emerald-900 font-bold ml-4">
                ✕
              </button>
            </div>
          )}
        </section>

        {/* Projects List Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <div
                key={proj.id}
                className="rounded-2xl bg-white border border-[#E4DDD1] p-6 shadow-sm hover:shadow-lg hover:border-[#D4AF37]/60 transition-all duration-300 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  {/* Status & Room Type */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-[#EDE8DE] text-[#141414] border border-[#D4AF37]/30 font-semibold">
                      {proj.roomType}
                    </span>
                    <span
                      className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded ${
                        proj.status === "Spec Exported"
                          ? "bg-emerald-500/15 text-emerald-800 border border-emerald-500/30"
                          : proj.status === "Approved"
                          ? "bg-blue-500/15 text-blue-800 border border-blue-500/30"
                          : "bg-amber-500/15 text-amber-800 border border-amber-500/30"
                      }`}
                    >
                      {proj.status}
                    </span>
                  </div>

                  {/* Project Name */}
                  <div className="space-y-1">
                    <h3 className="text-xl font-serif font-bold text-[#141414]">
                      {proj.projectName}
                    </h3>
                    <p className="text-[11px] text-[#141414]/50 font-mono">
                      Created: {proj.dateCreated}
                    </p>
                  </div>

                  {/* Surface Details Box */}
                  <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#E4DDD1] space-y-2 text-xs">
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#7C6648] block">
                        Floor Selection:
                      </span>
                      <span className="font-semibold text-[#141414]">{proj.floorTile}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-[#7C6648] block">
                        Wall Selection:
                      </span>
                      <span className="font-semibold text-[#141414]">{proj.wallTile}</span>
                    </div>
                    <div className="pt-2 border-t border-[#E4DDD1] grid grid-cols-2 gap-2 font-mono text-[11px]">
                      <div>
                        <span className="text-[#7C6648] block">Surface Area:</span>
                        <span className="font-bold text-[#141414]">{proj.areaSqFt} sq.ft</span>
                      </div>
                      <div>
                        <span className="text-[#7C6648] block">Tile Units:</span>
                        <span className="font-bold text-[#141414]">~{proj.tileCount} slabs</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-2 border-t border-[#E4DDD1] space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      href="/visualize"
                      className="py-2.5 px-3 rounded-xl text-center text-xs font-bold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] transition-all"
                    >
                      Open Studio
                    </Link>
                    <button
                      onClick={() => handleExport(proj.projectName)}
                      className="py-2.5 px-3 rounded-xl text-center text-xs font-bold uppercase tracking-wider text-[#141414] bg-white border border-[#E4DDD1] hover:border-[#D4AF37] transition-all cursor-pointer"
                    >
                      Export Spec
                    </button>
                  </div>

                  <button
                    onClick={() => handleDelete(proj.id)}
                    className="w-full text-center text-[11px] text-red-600/70 hover:text-red-700 pt-1 transition-colors cursor-pointer"
                  >
                    Remove Project
                  </button>
                </div>
              </div>
            ))}
          </div>

          {projects.length === 0 && (
            <div className="text-center py-20 p-8 rounded-2xl bg-white border border-[#E4DDD1] max-w-md mx-auto space-y-4">
              <p className="text-lg font-serif font-bold text-[#141414]">No saved designs found.</p>
              <p className="text-xs text-[#141414]/70">
                You haven&apos;t saved any room visualizer sessions yet. Start by visualizing your room in the studio.
              </p>
              <Link
                href="/visualization"
                className="inline-block px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest bg-[#141414] text-[#FAF8F5]"
              >
                Start First Design
              </Link>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}
