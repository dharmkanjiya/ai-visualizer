"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface NavbarProps {
  onOpenStudio?: () => void;
}

export default function Navbar({ onOpenStudio }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#141414]/95 backdrop-blur-md border-b border-[#D4AF37]/20 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-gradient-to-b from-[#141414]/90 via-[#141414]/60 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Endorsement */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#EAD9BE] via-[#D4AF37] to-[#B89758] p-0.5 shadow-[0_0_15px_rgba(212,175,55,0.3)] transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full bg-[#141414] rounded-[6px] flex items-center justify-center">
                {/* Geometric Tile Emblem */}
                <svg
                  className="w-5 h-5 text-[#D4AF37] transition-transform duration-500 group-hover:rotate-45"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="8" height="8" rx="1.5" />
                  <rect x="13" y="3" width="8" height="8" rx="1.5" />
                  <rect x="3" y="13" width="8" height="8" rx="1.5" />
                  <rect x="13" y="13" width="8" height="8" rx="1.5" />
                </svg>
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-baseline gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-[#FAF8F5] font-serif">
                  Tile<span className="text-[#D4AF37]">Nova</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase tracking-widest font-semibold px-1.5 py-0.5 rounded bg-[#D4AF37]/15 text-[#EAD9BE] border border-[#D4AF37]/30">
                  AI
                </span>
              </div>
              <span className="text-[10px] tracking-wider uppercase text-[#C5A880]/90 font-medium">
                Powered by Harsh Marketing
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/#hero"
              className="text-sm font-medium text-[#FAF8F5]/80 hover:text-[#D4AF37] transition-colors"
            >
              Home
            </Link>
            <Link
              href="/#collections"
              className="text-sm font-medium text-[#FAF8F5]/80 hover:text-[#D4AF37] transition-colors"
            >
              Explore Tiles
            </Link>
            <Link
              href="/#modes"
              className="text-sm font-medium text-[#FAF8F5]/80 hover:text-[#D4AF37] transition-colors"
            >
              AI Modes
            </Link>
            <Link
              href="/#how-it-works"
              className="text-sm font-medium text-[#FAF8F5]/80 hover:text-[#D4AF37] transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/#about"
              className="text-sm font-medium text-[#FAF8F5]/80 hover:text-[#D4AF37] transition-colors"
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="text-sm font-medium text-[#FAF8F5]/80 hover:text-[#D4AF37] transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Action Button & 360 Link */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/visualize-360"
              className="text-xs uppercase tracking-wider font-semibold text-[#EAD9BE] hover:text-[#D4AF37] transition-colors flex items-center gap-1.5 px-3 py-2 rounded-full border border-[#D4AF37]/20 hover:border-[#D4AF37]/50"
            >
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              360° Vision
            </Link>

            <button
              onClick={() => {
                if (onOpenStudio) {
                  onOpenStudio();
                } else {
                  const el = document.getElementById("visualizer-studio");
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth" });
                  } else {
                    window.location.href = "/visualize";
                  }
                }
              }}
              className="relative inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs uppercase tracking-widest font-semibold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 transition-all duration-300 shadow-[0_0_20px_rgba(212,175,55,0.35)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] cursor-pointer"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              className="p-2 rounded-lg bg-[#242424] text-[#FAF8F5] border border-[#D4AF37]/30 hover:border-[#D4AF37] transition-colors"
            >
              {mobileMenuOpen ? (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#141414]/98 border-b border-[#D4AF37]/20 px-6 py-6 space-y-4 backdrop-blur-xl">
          <div className="flex flex-col space-y-3">
            <Link
              href="/#hero"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#FAF8F5] hover:text-[#D4AF37]"
            >
              Home
            </Link>
            <Link
              href="/#collections"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#FAF8F5] hover:text-[#D4AF37]"
            >
              Explore Tiles
            </Link>
            <Link
              href="/#modes"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#FAF8F5] hover:text-[#D4AF37]"
            >
              Visualization Modes
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#FAF8F5] hover:text-[#D4AF37]"
            >
              How It Works
            </Link>
            <Link
              href="/visualize-360"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#D4AF37] flex items-center justify-between"
            >
              <span>360° Home Visualization</span>
              <span className="text-[10px] bg-[#D4AF37]/20 text-[#EAD9BE] px-2 py-0.5 rounded border border-[#D4AF37]/40 uppercase">R&D</span>
            </Link>
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#FAF8F5] hover:text-[#D4AF37]"
            >
              About Harsh Marketing
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-[#FAF8F5] hover:text-[#D4AF37]"
            >
              Contact
            </Link>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                const el = document.getElementById("visualizer-studio");
                if (el) {
                  el.scrollIntoView({ behavior: "smooth" });
                } else {
                  window.location.href = "/visualize";
                }
              }}
              className="w-full py-3 rounded-full text-center text-xs uppercase tracking-widest font-semibold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880]"
            >
              Start Visualizing
            </button>
            <p className="text-center text-[11px] text-[#C5A880] uppercase tracking-wider">
              Powered by Harsh Marketing
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
