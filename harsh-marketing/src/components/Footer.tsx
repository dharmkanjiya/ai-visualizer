"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

export default function Footer() {
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setEmail("");
      setName("");
      setMessage("");
    }, 4000);
  };

  return (
    <footer id="contact" className="bg-[#0D0D0D] text-[#FAF8F5] border-t border-[#D4AF37]/30 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative Gold Accent Top Glow */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#141414] via-[#D4AF37] to-[#141414]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-[#D4AF37]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Brand & Endorsement Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#EAD9BE] via-[#D4AF37] to-[#B89758] p-0.5">
                <div className="w-full h-full bg-[#141414] rounded-[6px] flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-[#D4AF37]"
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
              <div>
                <span className="text-2xl font-serif font-bold text-[#FAF8F5]">
                  Tile<span className="text-[#D4AF37]">Nova</span>
                </span>
                <span className="block text-[10px] tracking-wider uppercase text-[#C5A880]">
                  Powered by Harsh Marketing
                </span>
              </div>
            </Link>

            <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-semibold">
              Visualize. Transform. Experience.
            </p>

            <p className="text-xs text-[#FAF8F5]/70 leading-relaxed max-w-sm">
              TileNova is an independent AI-powered tile and interior visualization platform developed for architects, builders, and luxury homeowners. Powered by the tile distribution authority of Harsh Marketing.
            </p>

            <div className="pt-2 text-xs text-[#C5A880] space-y-1">
              <p className="flex items-center gap-2">
                <span className="text-[#D4AF37]">📍</span>
                <span>Harsh Marketing Showroom & Surface Studio</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#D4AF37]">✉️</span>
                <span>contact@harshmarketing.com</span>
              </p>
              <p className="flex items-center gap-2">
                <span className="text-[#D4AF37]">📞</span>
                <span>+91 98200 00000 / Showroom Helpline</span>
              </p>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FAF8F5]/75">
              <li>
                <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/visualization" className="hover:text-[#D4AF37] transition-colors font-medium text-[#FAF8F5]">
                  Visualization Modes
                </Link>
              </li>
              <li>
                <Link href="/visualize" className="hover:text-[#D4AF37] transition-colors">
                  ↳ Normal AI Studio (2D)
                </Link>
              </li>
              <li>
                <Link href="/visualize-360" className="hover:text-[#D4AF37] transition-colors">
                  ↳ 360° Studio (3D Workflow)
                </Link>
              </li>
              <li>
                <Link href="/tiles" className="hover:text-[#D4AF37] transition-colors">
                  Tile Catalogue
                </Link>
              </li>
              <li>
                <Link href="/my-designs" className="hover:text-[#D4AF37] transition-colors">
                  My Designs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#D4AF37] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Tile Collections */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
              Tile Library
            </h4>
            <ul className="space-y-2.5 text-xs text-[#FAF8F5]/75">
              <li>
                <Link href="/tiles?category=Marble" className="hover:text-[#D4AF37] transition-colors">
                  Marble Tiles
                </Link>
              </li>
              <li>
                <Link href="/tiles?category=Wooden" className="hover:text-[#D4AF37] transition-colors">
                  Wooden Tiles
                </Link>
              </li>
              <li>
                <Link href="/tiles?category=Ceramic" className="hover:text-[#D4AF37] transition-colors">
                  Ceramic Tiles
                </Link>
              </li>
              <li>
                <Link href="/tiles?category=Glossy" className="hover:text-[#D4AF37] transition-colors">
                  Glossy Tiles
                </Link>
              </li>
              <li>
                <Link href="/tiles?category=Stone" className="hover:text-[#D4AF37] transition-colors">
                  Stone Tiles
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact / Inquiries Box */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs uppercase tracking-widest font-semibold text-[#D4AF37]">
              Get in Touch with Harsh Marketing
            </h4>
            <p className="text-xs text-[#FAF8F5]/70">
              Need custom surface samples, contractor bulk quotes, or architect consultations? Send us an inquiry.
            </p>

            {contactSubmitted ? (
              <div className="p-4 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37] text-xs text-[#FAF8F5] space-y-1">
                <p className="font-bold text-[#D4AF37]">✓ Message Received!</p>
                <p className="text-[#FAF8F5]/80">
                  A Harsh Marketing surface specialist will reach out shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <input
                  type="text"
                  placeholder="Your Name / Studio"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-[#FAF8F5] placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  required
                />
                <input
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-[#FAF8F5] placeholder-white/40 focus:outline-none focus:border-[#D4AF37]"
                  required
                />
                <textarea
                  placeholder="Your inquiry or room project details..."
                  rows={2}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/15 text-xs text-[#FAF8F5] placeholder-white/40 focus:outline-none focus:border-[#D4AF37] resize-none"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-lg text-xs uppercase tracking-wider font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 transition-all cursor-pointer"
                >
                  Send Inquiry
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F5]/60">
          <p>
            © 2026 <strong>TileNova</strong>. All rights reserved. Powered by <strong>Harsh Marketing</strong>.
          </p>
          <div className="flex items-center gap-6">
            <span className="hover:text-[#FAF8F5] transition-colors cursor-pointer">
              Privacy Policy
            </span>
            <span className="hover:text-[#FAF8F5] transition-colors cursor-pointer">
              Terms of Service
            </span>
            <span className="hover:text-[#FAF8F5] transition-colors cursor-pointer">
              Architect Portal
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
