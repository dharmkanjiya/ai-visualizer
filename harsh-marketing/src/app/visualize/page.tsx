"use client";

import { useState, useRef, ChangeEvent, DragEvent } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function VisualizePage() {
  // Room photo state
  const [roomFile, setRoomFile] = useState<File | null>(null);
  const [roomPreview, setRoomPreview] = useState<string | null>(null);
  const [roomIsDragging, setRoomIsDragging] = useState<boolean>(false);

  // Tile photo state
  const [tileFile, setTileFile] = useState<File | null>(null);
  const [tilePreview, setTilePreview] = useState<string | null>(null);
  const [tileIsDragging, setTileIsDragging] = useState<boolean>(false);

  // Surface selection: "floor" | "wall" | "both"
  const [surface, setSurface] = useState<"floor" | "wall" | "both">("floor");

  // Loading & Generation states
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationStep, setGenerationStep] = useState<string>("");
  const [previewGenerated, setPreviewGenerated] = useState<boolean>(false);

  // Validation / Error message
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Guidelines toggle
  const [showGuidelines, setShowGuidelines] = useState<boolean>(false);

  // Input refs
  const roomInputRef = useRef<HTMLInputElement>(null);
  const tileInputRef = useRef<HTMLInputElement>(null);
  const previewSectionRef = useRef<HTMLDivElement>(null);

  // Allowed file extensions and MIME types
  const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
  const MAX_FILE_SIZE = 15 * 1024 * 1024; // 15MB

  // Format file size helper
  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  // Process Room Photo
  const processRoomFile = (file: File) => {
    setErrorMessage(null);
    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrorMessage("Please upload a valid room image file (JPG, JPEG, PNG, or WEBP).");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("Room image size exceeds the 15MB limit. Please choose a smaller image.");
      return;
    }

    setRoomFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setRoomPreview(e.target.result as string);
        setPreviewGenerated(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Process Tile Photo
  const processTileFile = (file: File) => {
    setErrorMessage(null);
    if (!ALLOWED_TYPES.includes(file.type)) {
      setErrorMessage("Please upload a valid tile image file (JPG, JPEG, PNG, or WEBP).");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage("Tile image size exceeds the 15MB limit. Please choose a smaller image.");
      return;
    }

    setTileFile(file);
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setTilePreview(e.target.result as string);
        setPreviewGenerated(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Remove Room Photo
  const handleRemoveRoomPhoto = () => {
    setRoomFile(null);
    setRoomPreview(null);
    setPreviewGenerated(false);
    if (roomInputRef.current) roomInputRef.current.value = "";
  };

  // Remove Tile Photo
  const handleRemoveTilePhoto = () => {
    setTileFile(null);
    setTilePreview(null);
    setPreviewGenerated(false);
    if (tileInputRef.current) tileInputRef.current.value = "";
  };

  // Generate Preview Handler
  const handleGeneratePreview = () => {
    setErrorMessage(null);

    if (!roomFile) {
      setErrorMessage("Please upload a room photograph before generating a preview.");
      return;
    }
    if (!tileFile) {
      setErrorMessage("Please upload a tile photograph or sample image before generating a preview.");
      return;
    }

    setIsGenerating(true);
    setGenerationStep("Analyzing room perspective and surface boundaries...");

    setTimeout(() => {
      setGenerationStep(`Aligning custom tile texture for ${surface === "floor" ? "Floor" : surface === "wall" ? "Wall" : "Floor & Wall"} plane...`);
    }, 1000);

    setTimeout(() => {
      setGenerationStep("Staging high-fidelity preview workspace...");
    }, 2000);

    setTimeout(() => {
      setIsGenerating(false);
      setPreviewGenerated(true);
      if (previewSectionRef.current) {
        previewSectionRef.current.scrollIntoView({ behavior: "smooth" });
      }
    }, 2800);
  };

  return (
    <div className="min-h-screen bg-[#141414] text-[#FAF8F5] flex flex-col font-sans selection:bg-[#D4AF37]/25 selection:text-[#141414]">
      <Navbar />

      <main className="flex-1 pt-24 pb-20">
        {/* Top Breadcrumb & Status Bar */}
        <div className="border-b border-white/10 bg-[#171717]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-[#FAF8F5]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/visualization" className="hover:text-[#D4AF37] transition-colors">
                Visualization Modes
              </Link>
              <span>/</span>
              <span className="text-[#D4AF37] font-medium">Normal AI Studio</span>
            </div>

            <div className="flex items-center gap-4">
              <Link
                href="/visualization"
                className="text-xs font-semibold text-[#EAD9BE] hover:text-[#D4AF37] flex items-center gap-1.5 transition-colors"
              >
                <span>← Back to Selection</span>
              </Link>
              <span className="text-white/20 hidden sm:inline">•</span>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs text-[#C5A880]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                2D Studio Active
              </span>
            </div>
          </div>
        </div>

        {/* Page Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-6">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-[#D4AF37]/35 text-xs text-[#D4AF37] font-semibold uppercase tracking-wider">
              Single-Photo AI Visualizer
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#FAF8F5] tracking-tight">
              Normal AI Studio
            </h1>
            <p className="text-sm sm:text-base text-[#FAF8F5]/75 font-light leading-relaxed">
              Upload your own room photograph and any tile photo from your collection or catalogue. Select your target surface to stage an accurate visualization preview.
            </p>
          </div>

          {/* Helpful Guidelines Toggle Button */}
          <div className="pt-4">
            <button
              onClick={() => setShowGuidelines(!showGuidelines)}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:text-[#EAD9BE] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{showGuidelines ? "Hide Upload Instructions & Tips" : "View Helpful Upload Instructions & Tips"}</span>
            </button>
          </div>

          {/* Expandable Guidelines Box */}
          {showGuidelines && (
            <div className="mt-4 p-6 rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/30 text-xs text-[#FAF8F5]/80 space-y-4 shadow-xl">
              <h3 className="text-sm font-serif font-bold text-[#EAD9BE] uppercase tracking-wider">
                Photo Guidelines for Best Results
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
                <div className="space-y-2 border-l-2 border-[#D4AF37]/60 pl-3">
                  <h4 className="font-bold text-[#FAF8F5]">Room Photograph:</h4>
                  <ul className="space-y-1 list-disc list-inside text-[#FAF8F5]/70">
                    <li>Shoot in well-lit natural daylight or even indoor lighting.</li>
                    <li>Ensure a clear view of the floor or main wall plane.</li>
                    <li>Avoid extreme wide-angle distortion or excessive clutter.</li>
                    <li>Accepted formats: JPG, JPEG, PNG, WEBP (up to 15MB).</li>
                  </ul>
                </div>
                <div className="space-y-2 border-l-2 border-[#D4AF37]/60 pl-3">
                  <h4 className="font-bold text-[#FAF8F5]">Tile Photograph:</h4>
                  <ul className="space-y-1 list-disc list-inside text-[#FAF8F5]/70">
                    <li>Capture the tile flat-lay (straight on) without angled distortion.</li>
                    <li>Can be a photo of an actual sample, catalogue scan, or digital swatch.</li>
                    <li>Avoid direct camera flash glare on glossy surfaces.</li>
                    <li>Accepted formats: JPG, JPEG, PNG, WEBP (up to 15MB).</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Error Message Alert */}
          {errorMessage && (
            <div className="mt-6 p-4 rounded-xl bg-red-950/60 border border-red-500/50 flex items-start justify-between gap-3 text-xs text-red-200">
              <div className="flex items-center gap-2">
                <span className="text-red-400 font-bold">⚠️</span>
                <span>{errorMessage}</span>
              </div>
              <button
                onClick={() => setErrorMessage(null)}
                className="text-red-400 hover:text-white font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>
          )}
        </div>

        {/* Upload Workspace: Side by Side on Desktop, Stacked on Mobile */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* 1. ROOM PHOTO UPLOAD CARD */}
            <div className="rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between min-h-[460px]">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#D4AF37] text-xs font-bold flex items-center justify-center">
                      1
                    </span>
                    <div>
                      <h2 className="text-base font-serif font-bold text-[#FAF8F5]">
                        Room Photograph
                      </h2>
                      <p className="text-[11px] text-[#FAF8F5]/60">
                        Upload the space you wish to restyle
                      </p>
                    </div>
                  </div>

                  {roomFile && (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      ✓ Selected
                    </span>
                  )}
                </div>

                {/* Dropzone & Preview Box */}
                {!roomPreview ? (
                  <div
                    onDragOver={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setRoomIsDragging(true);
                    }}
                    onDragLeave={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setRoomIsDragging(false);
                    }}
                    onDrop={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setRoomIsDragging(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) processRoomFile(file);
                    }}
                    onClick={() => roomInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 min-h-[260px] flex flex-col items-center justify-center gap-3 ${
                      roomIsDragging
                        ? "border-[#D4AF37] bg-[#D4AF37]/15"
                        : "border-white/20 hover:border-[#D4AF37]/60 bg-white/5 hover:bg-white/[0.08]"
                    }`}
                  >
                    <input
                      type="file"
                      ref={roomInputRef}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (file) processRoomFile(file);
                      }}
                      accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                      className="hidden"
                    />

                    <div className="w-14 h-14 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-inner">
                      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#FAF8F5]">
                        Upload room photo
                      </p>
                      <p className="text-xs text-[#FAF8F5]/60">
                        Drag & drop your photo here, or click to browse
                      </p>
                      <p className="text-[10px] text-[#C5A880] uppercase tracking-wider pt-1">
                        JPG, JPEG, PNG, WEBP • Max 15MB
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Room Preview Box */
                  <div className="space-y-4">
                    <div className="relative rounded-xl overflow-hidden bg-black/60 border border-[#D4AF37]/40 h-[260px]">
                      {/* Image Preview */}
                      <img
                        src={roomPreview}
                        alt="Room Preview"
                        className="w-full h-full object-cover"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded bg-[#141414]/90 backdrop-blur-md text-[10px] font-mono text-[#EAD9BE] border border-white/20">
                          Room Image Active
                        </span>
                        {roomFile && (
                          <span className="px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white/70">
                            {formatFileSize(roomFile.size)}
                          </span>
                        )}
                      </div>

                      {/* Bottom Info Bar */}
                      {roomFile && (
                        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                          <p className="text-xs font-semibold text-white truncate">
                            {roomFile.name}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Room Action Buttons: Replace & Remove */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => roomInputRef.current?.click()}
                        className="flex-1 py-2 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>Replace Photo</span>
                      </button>

                      <button
                        onClick={handleRemoveRoomPhoto}
                        className="py-2 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-red-300 hover:text-white bg-red-950/40 hover:bg-red-900/60 border border-red-500/40 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span>Remove Photo</span>
                      </button>

                      {/* Hidden input for replace */}
                      <input
                        type="file"
                        ref={roomInputRef}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const file = e.target.files?.[0];
                          if (file) processRoomFile(file);
                        }}
                        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                        className="hidden"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Step 1 Footer Note */}
              <div className="pt-2 border-t border-white/5 text-[11px] text-[#FAF8F5]/50 flex items-center gap-1.5">
                <span>💡</span>
                <span>Upload a clean perspective of your living room, bathroom, or kitchen.</span>
              </div>
            </div>

            {/* 2. TILE PHOTO UPLOAD CARD */}
            <div className="rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-6 sm:p-8 space-y-6 shadow-xl flex flex-col justify-between min-h-[460px]">
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#D4AF37] text-xs font-bold flex items-center justify-center">
                      2
                    </span>
                    <div>
                      <h2 className="text-base font-serif font-bold text-[#FAF8F5]">
                        Tile Photograph
                      </h2>
                      <p className="text-[11px] text-[#FAF8F5]/60">
                        Upload your custom tile sample or design
                      </p>
                    </div>
                  </div>

                  {tileFile && (
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      ✓ Selected
                    </span>
                  )}
                </div>

                {/* Dropzone & Preview Box */}
                {!tilePreview ? (
                  <div
                    onDragOver={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setTileIsDragging(true);
                    }}
                    onDragLeave={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setTileIsDragging(false);
                    }}
                    onDrop={(e: DragEvent<HTMLDivElement>) => {
                      e.preventDefault();
                      setTileIsDragging(false);
                      const file = e.dataTransfer.files?.[0];
                      if (file) processTileFile(file);
                    }}
                    onClick={() => tileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-300 min-h-[260px] flex flex-col items-center justify-center gap-3 ${
                      tileIsDragging
                        ? "border-[#D4AF37] bg-[#D4AF37]/15"
                        : "border-white/20 hover:border-[#D4AF37]/60 bg-white/5 hover:bg-white/[0.08]"
                    }`}
                  >
                    <input
                      type="file"
                      ref={tileInputRef}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => {
                        const file = e.target.files?.[0];
                        if (file) processTileFile(file);
                      }}
                      accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                      className="hidden"
                    />

                    <div className="w-14 h-14 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] shadow-inner">
                      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    </div>

                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-[#FAF8F5]">
                        Upload tile photo
                      </p>
                      <p className="text-xs text-[#FAF8F5]/60">
                        Drag & drop a sample, brochure scan, or tile photo
                      </p>
                      <p className="text-[10px] text-[#C5A880] uppercase tracking-wider pt-1">
                        JPG, JPEG, PNG, WEBP • Max 15MB
                      </p>
                    </div>
                  </div>
                ) : (
                  /* Tile Preview Box */
                  <div className="space-y-4">
                    <div className="relative rounded-xl overflow-hidden bg-black/60 border border-[#D4AF37]/40 h-[260px]">
                      {/* Image Preview */}
                      <img
                        src={tilePreview}
                        alt="Tile Sample Preview"
                        className="w-full h-full object-cover"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded bg-[#141414]/90 backdrop-blur-md text-[10px] font-mono text-[#EAD9BE] border border-white/20">
                          Tile Pattern Active
                        </span>
                        {tileFile && (
                          <span className="px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-white/70">
                            {formatFileSize(tileFile.size)}
                          </span>
                        )}
                      </div>

                      {/* Bottom Info Bar */}
                      {tileFile && (
                        <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                          <p className="text-xs font-semibold text-white truncate">
                            {tileFile.name}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Tile Action Buttons: Replace & Remove */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => tileInputRef.current?.click()}
                        className="flex-1 py-2 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span>Replace Photo</span>
                      </button>

                      <button
                        onClick={handleRemoveTilePhoto}
                        className="py-2 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider text-red-300 hover:text-white bg-red-950/40 hover:bg-red-900/60 border border-red-500/40 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        <span>Remove Photo</span>
                      </button>

                      {/* Hidden input for replace */}
                      <input
                        type="file"
                        ref={tileInputRef}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => {
                          const file = e.target.files?.[0];
                          if (file) processTileFile(file);
                        }}
                        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                        className="hidden"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Step 2 Footer Note */}
              <div className="pt-2 border-t border-white/5 text-[11px] text-[#FAF8F5]/50 flex items-center gap-1.5">
                <span>💡</span>
                <span>You can upload showroom tile photos, brochure screenshots, or texture tiles.</span>
              </div>
            </div>
          </div>

          {/* 3. SURFACE SELECTION & 4. VISUALIZATION SETTINGS */}
          <div className="mt-8 rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/35 p-6 sm:p-8 space-y-8 shadow-xl">
            {/* Step 3: Surface Selection */}
            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/60 text-[#D4AF37] text-xs font-bold flex items-center justify-center">
                  3
                </span>
                <div>
                  <h3 className="text-base font-serif font-bold text-[#FAF8F5]">
                    Surface Selection
                  </h3>
                  <p className="text-[11px] text-[#FAF8F5]/60">
                    Select where the custom tile design should be visualized
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                {/* Option 1: Floor Tiles */}
                <button
                  type="button"
                  onClick={() => setSurface("floor")}
                  className={`p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3 ${
                    surface === "floor"
                      ? "border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_20px_rgba(212,175,55,0.25)] ring-1 ring-[#D4AF37]"
                      : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FAF8F5]">
                      Floor Tiles
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
                        surface === "floor"
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#141414] font-bold"
                          : "border-white/30"
                      }`}
                    >
                      {surface === "floor" && "✓"}
                    </div>
                  </div>
                  <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
                    Map tile pattern horizontally across the detected floor surface with perspective foreshortening.
                  </p>
                </button>

                {/* Option 2: Wall Tiles */}
                <button
                  type="button"
                  onClick={() => setSurface("wall")}
                  className={`p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3 ${
                    surface === "wall"
                      ? "border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_20px_rgba(212,175,55,0.25)] ring-1 ring-[#D4AF37]"
                      : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FAF8F5]">
                      Wall Tiles
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
                        surface === "wall"
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#141414] font-bold"
                          : "border-white/30"
                      }`}
                    >
                      {surface === "wall" && "✓"}
                    </div>
                  </div>
                  <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
                    Apply tile patterns vertically across bathroom shower walls, kitchen splashbacks, or accent walls.
                  </p>
                </button>

                {/* Option 3: Both Floor and Wall */}
                <button
                  type="button"
                  onClick={() => setSurface("both")}
                  className={`p-5 rounded-xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-3 ${
                    surface === "both"
                      ? "border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_20px_rgba(212,175,55,0.25)] ring-1 ring-[#D4AF37]"
                      : "border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/[0.08]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FAF8F5]">
                      Both Floor and Wall
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center text-xs ${
                        surface === "both"
                          ? "border-[#D4AF37] bg-[#D4AF37] text-[#141414] font-bold"
                          : "border-white/30"
                      }`}
                    >
                      {surface === "both" && "✓"}
                    </div>
                  </div>
                  <p className="text-xs text-[#FAF8F5]/70 leading-relaxed">
                    Coordinate integrated continuous surface coverage across both flooring and vertical wall planes.
                  </p>
                </button>
              </div>
            </div>

            {/* Step 4: Visualization Settings & Action Bar */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase font-semibold text-[#C5A880] tracking-wider">
                    Current Setup:
                  </span>
                  <span className="text-xs text-[#FAF8F5]">
                    {roomFile ? "Room Uploaded ✓" : "Room Missing"} • {tileFile ? "Tile Uploaded ✓" : "Tile Missing"} • Surface: {surface === "floor" ? "Floor" : surface === "wall" ? "Wall" : "Both Floor & Wall"}
                  </span>
                </div>
                <p className="text-[11px] text-[#FAF8F5]/50">
                  Ready to stage your customized room perspective.
                </p>
              </div>

              {/* Generate Preview Button */}
              <div>
                <button
                  type="button"
                  onClick={handleGeneratePreview}
                  disabled={isGenerating}
                  className={`px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-bold text-[#141414] transition-all duration-300 shadow-xl flex items-center justify-center gap-2.5 cursor-pointer ${
                    isGenerating
                      ? "bg-[#D4AF37]/60 cursor-not-allowed"
                      : "bg-gradient-to-r from-[#EAD9BE] via-[#D4AF37] to-[#C5A880] hover:brightness-110 shadow-[0_0_25px_rgba(212,175,55,0.35)]"
                  }`}
                >
                  {isGenerating ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-[#141414]" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Generate Preview</span>
                      <svg className="w-4 h-4 text-[#141414]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Loading Indicator State */}
            {isGenerating && (
              <div className="p-6 rounded-xl bg-white/5 border border-[#D4AF37]/40 space-y-3 animate-pulse">
                <div className="flex items-center justify-between text-xs text-[#EAD9BE]">
                  <span className="font-semibold">{generationStep}</span>
                  <span className="font-mono">TileNova Engine Active</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#C5A880] to-[#D4AF37] w-2/3 animate-[shimmer_2s_infinite]" />
                </div>
              </div>
            )}
          </div>

          {/* 5. GENERATED PREVIEW & STAGING WORKSPACE */}
          {previewGenerated && roomPreview && tilePreview && (
            <div ref={previewSectionRef} className="mt-12 space-y-6">
              {/* Honest AI Backend Disclaimer Banner */}
              <div className="rounded-2xl bg-[#D4AF37]/10 border-2 border-[#D4AF37]/50 p-6 backdrop-blur-md shadow-xl flex flex-col sm:flex-row items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37] text-[#141414] font-bold flex items-center justify-center shrink-0">
                  ℹ
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm sm:text-base font-serif font-bold text-[#EAD9BE]">
                      Preview Staged Successfully
                    </h4>
                    <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-[#D4AF37] text-[#141414]">
                      Interface Verification
                    </span>
                  </div>
                  <p className="text-xs text-[#FAF8F5]/85 leading-relaxed">
                    Your room photo and tile sample are paired and aligned for the selected <strong>{surface === "floor" ? "Floor" : surface === "wall" ? "Wall" : "Floor & Wall"}</strong> surface.
                  </p>
                  <p className="text-xs text-[#FAF8F5]/65 leading-relaxed">
                    <em>Notice:</em> This interface prepares your spatial coordinates and tile assets. Photorealistic neural inpainting and lighting synthesis will be powered in the next step when the AI generation backend is connected.
                  </p>
                </div>
              </div>

              {/* Staged Visual Comparison Cards */}
              <div className="rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/35 p-6 sm:p-8 space-y-6 shadow-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#C5A880] font-semibold">
                      Staged Assets
                    </span>
                    <h3 className="text-xl font-serif font-bold text-[#FAF8F5]">
                      Visualizer Workspace
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#D4AF37]/20 text-[#EAD9BE] border border-[#D4AF37]/40">
                      Target Surface: {surface === "floor" ? "Floor Tiles" : surface === "wall" ? "Wall Tiles" : "Floor & Wall"}
                    </span>
                  </div>
                </div>

                {/* Side by side staged view */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  {/* Left: Uploaded Room with Surface Plane Grid */}
                  <div className="md:col-span-8 relative rounded-xl overflow-hidden bg-black/80 border border-white/15 h-[380px] sm:h-[450px]">
                    <img
                      src={roomPreview}
                      alt="Staged Room"
                      className="w-full h-full object-cover"
                    />

                    {/* Perspective Guide Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

                    {/* Simulated Surface Grid Indicator */}
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-md bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/40 text-xs font-mono text-[#D4AF37] flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span>Target: {surface.toUpperCase()} PLANE DETECTED</span>
                    </div>

                    {/* Floating tile sample stamp */}
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#141414]/90 backdrop-blur-md border border-[#D4AF37]/30 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden border border-[#D4AF37]/50 shrink-0">
                          <img src={tilePreview} alt="Selected Tile" className="w-full h-full object-cover" />
                        </div>
                        <div className="text-xs">
                          <p className="font-semibold text-[#FAF8F5] truncate max-w-[200px]">
                            {tileFile?.name || "Uploaded Tile Sample"}
                          </p>
                          <p className="text-[10px] text-[#C5A880]">
                            Surface: {surface === "floor" ? "Floor Tiles" : surface === "wall" ? "Wall Tiles" : "Floor & Wall"}
                          </p>
                        </div>
                      </div>

                      <div className="text-right text-xs">
                        <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          Ready for AI Backend
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Selected Tile Sample Spec Card */}
                  <div className="md:col-span-4 rounded-xl bg-[#171717] border border-white/10 p-5 space-y-4 flex flex-col justify-between">
                    <div className="space-y-4">
                      <h4 className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold border-b border-white/10 pb-2">
                        Tile Asset Specification
                      </h4>

                      <div className="relative h-44 rounded-lg overflow-hidden border border-[#D4AF37]/40 bg-black">
                        <img src={tilePreview} alt="Tile Preview" className="w-full h-full object-cover" />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] font-mono text-[#EAD9BE]">
                          Active Sample
                        </span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex justify-between text-[#FAF8F5]/70">
                          <span>Tile File:</span>
                          <span className="font-semibold text-[#FAF8F5] truncate max-w-[140px]">{tileFile?.name}</span>
                        </div>
                        <div className="flex justify-between text-[#FAF8F5]/70">
                          <span>File Size:</span>
                          <span className="font-semibold text-[#FAF8F5]">{tileFile ? formatFileSize(tileFile.size) : "-"}</span>
                        </div>
                        <div className="flex justify-between text-[#FAF8F5]/70">
                          <span>Target Surface:</span>
                          <span className="font-semibold text-[#D4AF37] uppercase">{surface}</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-white/10 space-y-2">
                      <button
                        onClick={() => {
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-full py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-[#141414] bg-[#EDE8DE] hover:bg-[#D4AF37] transition-all cursor-pointer"
                      >
                        Adjust Uploads
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {/* Navigation Return Links */}
          <div className="pt-12 pb-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              href="/visualization"
              className="text-xs font-semibold text-[#EAD9BE] hover:text-[#D4AF37] flex items-center gap-2 transition-colors"
            >
              <span>← Back to Visualization Selection</span>
            </Link>

            <div className="flex items-center gap-6 text-xs text-[#FAF8F5]/60">
              <Link href="/" className="hover:text-[#D4AF37] transition-colors">
                Home Page
              </Link>
              <span>•</span>
              <Link href="/visualize-360" className="hover:text-[#D4AF37] transition-colors">
                Explore 360° Home Studio →
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
