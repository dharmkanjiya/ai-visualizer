"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("Residential Luxury");
  const [area, setArea] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;
    setSubmitted(true);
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
              <span className="text-[#D4AF37] font-semibold">Contact & Enquiries</span>
            </div>

            <Link
              href="/visualization"
              className="text-xs font-semibold text-[#141414] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
            >
              <span>Launch Studio →</span>
            </Link>
          </div>
        </div>

        {/* Section Header */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EDE8DE] border border-[#D4AF37]/40 text-xs text-[#141414] font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
              <span>Harsh Marketing Surface Advisory</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#141414] tracking-tight">
              Get in Touch with Our Surface Specialists
            </h1>

            <p className="text-sm sm:text-base text-[#141414]/75 font-light leading-relaxed">
              Connect directly with the Harsh Marketing technical team for architect sample swatches, commercial
              bill of materials, showroom walk-throughs, or custom AI room visualization consultations.
            </p>
          </div>
        </section>

        {/* Contact Information & Interactive Form */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Showroom Info & Consultation Benefits */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-8 rounded-3xl bg-[#141414] text-[#FAF8F5] border border-[#D4AF37]/35 shadow-xl space-y-6">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] font-semibold">
                    Showroom & Technical Hub
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#FAF8F5] mt-1">
                    Harsh Marketing Surface Studio
                  </h3>
                </div>

                <div className="space-y-4 text-xs text-[#FAF8F5]/80 pt-2 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <span className="text-base text-[#D4AF37]">📍</span>
                    <div>
                      <strong className="text-[#FAF8F5] block">Flagship Showroom</strong>
                      <span>Harsh Marketing Premier Surfaces, Tile & Architectural Stone Galleria</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-base text-[#D4AF37]">✉️</span>
                    <div>
                      <strong className="text-[#FAF8F5] block">Official Email</strong>
                      <span>contact@harshmarketing.com</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-base text-[#D4AF37]">📞</span>
                    <div>
                      <strong className="text-[#FAF8F5] block">Helpline & Consultations</strong>
                      <span>+91 98200 00000 / Showroom Support</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-base text-[#D4AF37]">🕒</span>
                    <div>
                      <strong className="text-[#FAF8F5] block">Operating Hours</strong>
                      <span>Monday – Saturday: 10:00 AM – 7:30 PM IST</span>
                    </div>
                  </div>
                </div>

                {/* Direct Action Link */}
                <div className="pt-4 border-t border-white/10">
                  <Link
                    href="/visualization"
                    className="w-full py-3 rounded-xl text-center text-xs uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 block transition-all shadow-md"
                  >
                    Open TileNova Visualizer
                  </Link>
                </div>
              </div>

              {/* Architect Consultation Note */}
              <div className="p-6 rounded-2xl bg-white border border-[#E4DDD1] space-y-3 shadow-sm">
                <span className="text-xs font-mono uppercase tracking-wider text-[#997738] font-bold">
                  For Architects & Contractors
                </span>
                <p className="text-xs text-[#141414]/75 leading-relaxed">
                  Harsh Marketing offers full BIM objects, physical sample courier dispatches, and calibrated slip-rating certifications for commercial projects across India.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white border border-[#E4DDD1] p-8 sm:p-10 shadow-lg space-y-6">
                <div className="space-y-1">
                  <h3 className="text-2xl font-serif font-bold text-[#141414]">
                    Send Project Inquiry
                  </h3>
                  <p className="text-xs text-[#141414]/70">
                    Fill out the form below. A Harsh Marketing surface consultant will respond within 24 hours.
                  </p>
                </div>

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-500/10 border border-emerald-500/40 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-800 flex items-center justify-center mx-auto text-xl font-bold">
                      ✓
                    </div>
                    <h4 className="text-lg font-serif font-bold text-[#141414]">Inquiry Submitted!</h4>
                    <p className="text-xs text-[#141414]/75 max-w-sm mx-auto">
                      Thank you, {name}. Our Harsh Marketing surface consultant has received your inquiry and will reach out to {email} shortly.
                    </p>
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="mt-4 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#141414] text-[#FAF8F5]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#141414]">
                          Your Name / Studio <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Ar. Rajesh Mehta"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E4DDD1] text-xs text-[#141414] focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#141414]">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@studio.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E4DDD1] text-xs text-[#141414] focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#141414]">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98000 00000"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E4DDD1] text-xs text-[#141414] focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-[#141414]">
                          Project Category
                        </label>
                        <select
                          value={projectType}
                          onChange={(e) => setProjectType(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E4DDD1] text-xs text-[#141414] focus:outline-none focus:border-[#D4AF37]"
                        >
                          <option value="Residential Luxury">Residential Luxury</option>
                          <option value="Commercial / Office">Commercial / Office</option>
                          <option value="Hospitality / Resort">Hospitality / Resort</option>
                          <option value="Architectural Partnership">Architectural Partnership</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#141414]">
                        Estimated Surface Area (Optional)
                      </label>
                      <input
                        type="text"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        placeholder="e.g. 1,200 sq.ft floor + 600 sq.ft wall"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E4DDD1] text-xs text-[#141414] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#141414]">
                        Project Requirements or Inquiries
                      </label>
                      <textarea
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Detail your room visualization goals, preferred tile finishes, or required sample dispatches..."
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF8F5] border border-[#E4DDD1] text-xs text-[#141414] focus:outline-none focus:border-[#D4AF37] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-xl text-xs uppercase tracking-widest font-bold text-[#141414] bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shadow-md transition-all cursor-pointer"
                    >
                      Submit Project Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
