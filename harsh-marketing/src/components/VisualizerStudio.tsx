"use client";

import { useState, useRef, ChangeEvent, DragEvent } from "react";
import { TILE_COLLECTIONS, SAMPLE_ROOMS, TileItem } from "../data/tiles";

interface VisualizerStudioProps {
  initialTileId?: string;
}

export default function VisualizerStudio({ initialTileId }: VisualizerStudioProps) {
  // Room state: default to first sample room
  const [selectedSampleRoom, setSelectedSampleRoom] = useState(SAMPLE_ROOMS[0]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  // Tile selection state
  const [selectedTile, setSelectedTile] = useState<TileItem>(() => {
    if (initialTileId) {
      const match = TILE_COLLECTIONS.find((t) => t.id === initialTileId);
      if (match) return match;
    }
    return TILE_COLLECTIONS[0];
  });

  // Surface target state: "floor" | "wall" | "both"
  const [surfaceTarget, setSurfaceTarget] = useState<"floor" | "wall" | "both">("floor");

  // Comparison slider position (percentage 0 - 100)
  const [sliderPosition, setSliderPosition] = useState<number>(50);
  const [viewMode, setViewMode] = useState<"slider" | "toggle" | "split">("slider");
  const [toggleIsOriginal, setToggleIsOriginal] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isSaved, setIsSaved] = useState<boolean>(false);
  const [categoryFilter, setCategoryFilter] = useState<string>("All");

  const fileInputRef = useRef<HTMLInputElement>(null);
  const sliderContainerRef = useRef<HTMLDivElement>(null);

  // File upload handler
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file (.jpg, .png, .webp)");
      return;
    }
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setUploadedImage(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  // Drag and drop handlers
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  // Reset uploaded image back to sample rooms
  const handleClearUploadedImage = () => {
    setUploadedImage(null);
    setUploadedFileName(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Slider dragging mechanics
  const handleSliderMove = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.round((x / rect.width) * 100);
    setSliderPosition(percent);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length > 0) {
      handleSliderMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons === 1) {
      handleSliderMove(e.clientX);
    }
  };

  const activeImage = uploadedImage || selectedSampleRoom.originalImage;

  // Filtered tiles
  const filteredTiles =
    categoryFilter === "All"
      ? TILE_COLLECTIONS
      : TILE_COLLECTIONS.filter((t) => t.category === categoryFilter);

  return (
    <section id="visualizer-studio" className="py-20 bg-[#141414] text-[#FAF8F5] relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-[#D4AF37]/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Studio Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F5]/10 border border-[#D4AF37]/40 text-[#EAD9BE] text-xs font-semibold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
              TileNova Normal AI Studio
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold tracking-tight text-[#FAF8F5]">
              Interactive Room Visualizer
            </h2>
            <p className="text-sm sm:text-base text-[#FAF8F5]/70 max-w-2xl font-light">
              Upload your own room photograph or select a sample luxury suite. Choose tiles from our signature catalog to see real-time surfaces and compare before/after images.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">
              Powered by Harsh Marketing
            </span>
          </div>
        </div>

        {/* Studio Main Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Upload Controls, Presets & Surface Customizer */}
          <div className="lg:col-span-4 space-y-6">
            {/* Step 1: Upload Your Room Photo Box */}
            <div className="rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-6 space-y-5 shadow-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold flex items-center justify-center">
                    1
                  </span>
                  <h3 className="text-sm uppercase tracking-wider font-semibold text-[#FAF8F5]">
                    Room Photograph
                  </h3>
                </div>
                {uploadedImage && (
                  <button
                    onClick={handleClearUploadedImage}
                    className="text-[11px] text-[#C5A880] hover:text-[#FAF8F5] underline underline-offset-2 transition-colors cursor-pointer"
                  >
                    Reset Photo
                  </button>
                )}
              </div>

              {/* Drag and Drop Zone */}
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
                  isDragging
                    ? "border-[#D4AF37] bg-[#D4AF37]/15"
                    : uploadedImage
                    ? "border-[#D4AF37]/60 bg-[#D4AF37]/5"
                    : "border-white/20 hover:border-[#D4AF37]/50 bg-white/5 hover:bg-white/[0.08]"
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileUpload}
                  accept="image/png, image/jpeg, image/jpg, image/webp"
                  className="hidden"
                />

                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shadow-inner">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.8}
                        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                  </div>

                  {uploadedImage ? (
                    <div>
                      <p className="text-xs font-semibold text-[#D4AF37] truncate max-w-[200px]">
                        ✓ {uploadedFileName || "Custom Room Uploaded"}
                      </p>
                      <p className="text-[11px] text-[#FAF8F5]/60 mt-1">
                        Click or drag to replace room image
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-semibold text-[#FAF8F5]">
                        Upload room photo
                      </p>
                      <p className="text-[11px] text-[#FAF8F5]/60 mt-1">
                        Drag and drop, or browse (.jpg, .png, .webp)
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Sample Room Presets for immediate trial */}
              <div className="space-y-2 pt-2">
                <span className="text-[11px] font-medium text-[#FAF8F5]/60 uppercase tracking-wider block">
                  Or select sample luxury room:
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SAMPLE_ROOMS.map((room) => {
                    const isSelected = !uploadedImage && selectedSampleRoom.id === room.id;
                    return (
                      <button
                        key={room.id}
                        onClick={() => {
                          setUploadedImage(null);
                          setSelectedSampleRoom(room);
                        }}
                        className={`text-left p-2 rounded-lg border text-xs transition-all cursor-pointer ${
                          isSelected
                            ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#EAD9BE] font-semibold"
                            : "border-white/10 bg-white/5 text-[#FAF8F5]/80 hover:border-white/30"
                        }`}
                      >
                        <p className="truncate font-medium">{room.name}</p>
                        <p className="text-[10px] text-[#C5A880]/80">{room.type}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Step 2: Select Surface Placement */}
            <div className="rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-6 space-y-4 shadow-xl">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold flex items-center justify-center">
                  2
                </span>
                <h3 className="text-sm uppercase tracking-wider font-semibold text-[#FAF8F5]">
                  Surface Target
                </h3>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: "floor", label: "Floor Surface" },
                    { id: "wall", label: "Wall Accents" },
                    { id: "both", label: "Both Surfaces" },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setSurfaceTarget(mode.id)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium border text-center transition-all cursor-pointer ${
                      surfaceTarget === mode.id
                        ? "bg-[#D4AF37] text-[#141414] font-bold border-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.4)]"
                        : "bg-white/5 text-[#FAF8F5]/70 border-white/10 hover:border-white/30"
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Tile Specifications Summary Card */}
            <div className="rounded-2xl bg-gradient-to-br from-[#1F1F1F] to-[#171717] border border-[#D4AF37]/40 p-6 space-y-4 shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-widest text-[#C5A880] font-semibold">
                  Selected Surface Spec
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-[#D4AF37]/20 text-[#EAD9BE] border border-[#D4AF37]/30">
                  {selectedTile.category}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-xl font-serif font-bold text-[#FAF8F5]">
                  {selectedTile.name}
                </h4>
                <p className="text-xs text-[#FAF8F5]/70">{selectedTile.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-white/10">
                <div>
                  <span className="text-[#FAF8F5]/50 block text-[10px] uppercase">Format</span>
                  <span className="font-semibold text-[#FAF8F5]">{selectedTile.dimensions}</span>
                </div>
                <div>
                  <span className="text-[#FAF8F5]/50 block text-[10px] uppercase">Surface Finish</span>
                  <span className="font-semibold text-[#D4AF37]">{selectedTile.finish}</span>
                </div>
                <div>
                  <span className="text-[#FAF8F5]/50 block text-[10px] uppercase">Color Profile</span>
                  <span className="font-semibold text-[#FAF8F5]">{selectedTile.colorTone}</span>
                </div>
                <div>
                  <span className="text-[#FAF8F5]/50 block text-[10px] uppercase">Ideal Application</span>
                  <span className="font-semibold text-[#FAF8F5] truncate block">{selectedTile.idealFor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Visualizer Viewport with Slider, Toggle & Controls */}
          <div className="lg:col-span-8 space-y-6">
            {/* Viewport Control Bar */}
            <div className="rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-wider text-[#FAF8F5]/70 font-medium">
                  Compare Mode:
                </span>
                <div className="inline-flex rounded-lg bg-white/5 p-1 border border-white/10">
                  <button
                    onClick={() => setViewMode("slider")}
                    className={`px-3 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === "slider"
                        ? "bg-[#D4AF37] text-[#141414]"
                        : "text-[#FAF8F5]/70 hover:text-white"
                    }`}
                  >
                    Interactive Slider
                  </button>
                  <button
                    onClick={() => setViewMode("toggle")}
                    className={`px-3 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === "toggle"
                        ? "bg-[#D4AF37] text-[#141414]"
                        : "text-[#FAF8F5]/70 hover:text-white"
                    }`}
                  >
                    Instant Toggle
                  </button>
                  <button
                    onClick={() => setViewMode("split")}
                    className={`px-3 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      viewMode === "split"
                        ? "bg-[#D4AF37] text-[#141414]"
                        : "text-[#FAF8F5]/70 hover:text-white"
                    }`}
                  >
                    Side-by-Side
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => {
                    setIsSaved(true);
                    setTimeout(() => setIsSaved(false), 3000);
                  }}
                  className="px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-[#FAF8F5] border border-white/20 transition-all cursor-pointer flex items-center gap-1.5"
                >
                  {isSaved ? (
                    <>
                      <span className="text-emerald-400">✓</span>
                      <span>Design Saved!</span>
                    </>
                  ) : (
                    <>
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                      </svg>
                      <span>Save Design</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Interactive Viewport Canvas */}
            <div className="relative rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#D4AF37]/40 shadow-2xl min-h-[460px] sm:min-h-[520px]">
              {/* SLIDER MODE */}
              {viewMode === "slider" && (
                <div
                  ref={sliderContainerRef}
                  onMouseMove={handleMouseMove}
                  onTouchMove={handleTouchMove}
                  className="relative w-full h-[460px] sm:h-[520px] select-none cursor-ew-resize overflow-hidden"
                >
                  {/* Layer 1: Redesigned Room (Full width underneath) */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-all duration-300"
                    style={{ backgroundImage: `url(${activeImage})` }}
                  >
                    {/* Simulated Tile Transformation Filter Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                    {/* Realistic Floor Surface Overlay */}
                    <div
                      className="absolute bottom-0 inset-x-0 h-[48%] pointer-events-none mix-blend-overlay opacity-90 transition-all duration-500"
                      style={{
                        backgroundImage: `url(${selectedTile.image})`,
                        backgroundSize: "280px 280px",
                        transform: "perspective(400px) rotateX(45deg) scale(1.4)",
                        transformOrigin: "bottom center",
                      }}
                    />

                    {/* Ambient Glow for Polished / Glossy Finish */}
                    <div
                      className={`absolute bottom-0 inset-x-0 h-[45%] pointer-events-none ${
                        selectedTile.finish === "Glossy" || selectedTile.finish === "Polished"
                          ? "bg-gradient-to-t from-[#D4AF37]/15 via-[#FAF8F5]/10 to-transparent"
                          : "bg-transparent"
                      }`}
                    />

                    {/* Redesigned Watermark / Tag */}
                    <div className="absolute top-4 right-4 z-10 px-3 py-1 rounded bg-[#D4AF37] text-[#141414] text-[11px] font-bold tracking-wider uppercase shadow-lg">
                      TileNova Redesign: {selectedTile.name}
                    </div>
                  </div>

                  {/* Layer 2: Original Room (Clipped from left using sliderPosition %) */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ width: `${sliderPosition}%` }}
                  >
                    <div
                      className="absolute inset-0 bg-cover bg-center w-[1200px]"
                      style={{
                        backgroundImage: `url(${activeImage})`,
                        width: sliderContainerRef.current?.clientWidth || "100%",
                        height: "100%",
                      }}
                    >
                      <div className="absolute inset-0 bg-black/20" />
                      <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded bg-black/75 backdrop-blur-md text-[#FAF8F5] text-[11px] font-semibold tracking-wider uppercase border border-white/20">
                        Original Photograph
                      </div>
                    </div>
                  </div>

                  {/* Draggable Divider Line & Knob */}
                  <div
                    className="absolute top-0 bottom-0 z-30 w-1 bg-[#D4AF37] shadow-[0_0_15px_rgba(212,175,55,0.8)]"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-[#141414] border-2 border-[#D4AF37] shadow-[0_0_20px_rgba(212,175,55,0.9)] flex items-center justify-center text-[#D4AF37]">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l4-4 4 4m0 6l-4 4-4-4" transform="rotate(90 12 12)" />
                      </svg>
                    </div>
                  </div>

                  {/* Guidance hint */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-[#141414]/80 backdrop-blur-md border border-[#D4AF37]/30 text-[11px] text-[#EAD9BE] pointer-events-none">
                    Drag slider horizontally to compare original vs redesigned room
                  </div>
                </div>
              )}

              {/* TOGGLE MODE */}
              {viewMode === "toggle" && (
                <div className="relative w-full h-[460px] sm:h-[520px]">
                  <div
                    className="w-full h-full bg-cover bg-center transition-all duration-500"
                    style={{ backgroundImage: `url(${activeImage})` }}
                  >
                    {!toggleIsOriginal && (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
                        <div
                          className="absolute bottom-0 inset-x-0 h-[48%] pointer-events-none mix-blend-overlay opacity-90 transition-all duration-500"
                          style={{
                            backgroundImage: `url(${selectedTile.image})`,
                            backgroundSize: "280px 280px",
                            transform: "perspective(400px) rotateX(45deg) scale(1.4)",
                            transformOrigin: "bottom center",
                          }}
                        />
                      </>
                    )}

                    <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                      <span className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                        toggleIsOriginal
                          ? "bg-black/80 text-white border border-white/20"
                          : "bg-[#D4AF37] text-[#141414]"
                      }`}>
                        {toggleIsOriginal ? "Viewing Original Space" : `TileNova Redesign: ${selectedTile.name}`}
                      </span>

                      <button
                        onClick={() => setToggleIsOriginal(!toggleIsOriginal)}
                        className="px-4 py-2 rounded-lg bg-[#141414]/90 hover:bg-[#141414] border border-[#D4AF37] text-xs font-bold text-[#D4AF37] uppercase tracking-wider shadow-lg transition-all cursor-pointer"
                      >
                        {toggleIsOriginal ? "Switch to Redesign" : "Switch to Original"}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SIDE-BY-SIDE MODE */}
              {viewMode === "split" && (
                <div className="grid grid-cols-1 md:grid-cols-2 h-[460px] sm:h-[520px] divide-y md:divide-y-0 md:divide-x divide-[#D4AF37]/30">
                  {/* Left: Original */}
                  <div
                    className="relative h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${activeImage})` }}
                  >
                    <div className="absolute top-4 left-4 px-3 py-1 rounded bg-black/80 text-white text-[11px] font-semibold uppercase tracking-wider border border-white/20">
                      Original Room
                    </div>
                  </div>

                  {/* Right: Redesigned */}
                  <div
                    className="relative h-full bg-cover bg-center overflow-hidden"
                    style={{ backgroundImage: `url(${activeImage})` }}
                  >
                    <div
                      className="absolute bottom-0 inset-x-0 h-[48%] pointer-events-none mix-blend-overlay opacity-90"
                      style={{
                        backgroundImage: `url(${selectedTile.image})`,
                        backgroundSize: "240px 240px",
                        transform: "perspective(400px) rotateX(45deg) scale(1.4)",
                        transformOrigin: "bottom center",
                      }}
                    />
                    <div className="absolute top-4 left-4 px-3 py-1 rounded bg-[#D4AF37] text-[#141414] text-[11px] font-bold uppercase tracking-wider">
                      TileNova Redesign ({selectedTile.name})
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Step 3: Tile Selector Ribbon */}
            <div className="rounded-2xl bg-[#1B1B1B] border border-[#D4AF37]/30 p-6 space-y-4 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/50 text-[#D4AF37] text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <h3 className="text-sm uppercase tracking-wider font-semibold text-[#FAF8F5]">
                    Select Tile from Harsh Marketing Catalog
                  </h3>
                </div>

                {/* Category Filter Pills */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
                  {["All", "Marble", "Wooden", "Ceramic", "Glossy", "Stone"].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer shrink-0 ${
                        categoryFilter === cat
                          ? "bg-[#D4AF37] text-[#141414] font-bold"
                          : "bg-white/5 text-[#FAF8F5]/70 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Horizontal Scrollable Tiles */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {filteredTiles.slice(0, 8).map((tile) => {
                  const isCurrent = selectedTile.id === tile.id;
                  return (
                    <button
                      key={tile.id}
                      onClick={() => setSelectedTile(tile)}
                      className={`relative rounded-xl overflow-hidden p-2.5 text-left border transition-all duration-300 cursor-pointer group flex flex-col justify-between ${
                        isCurrent
                          ? "border-[#D4AF37] bg-[#D4AF37]/15 shadow-[0_0_20px_rgba(212,175,55,0.3)] ring-1 ring-[#D4AF37]"
                          : "border-white/10 bg-white/5 hover:border-white/30 hover:bg-white/10"
                      }`}
                    >
                      {/* Tile Preview Swatch */}
                      <div className="relative h-20 w-full rounded-lg overflow-hidden mb-2 bg-[#262626]">
                        <div
                          className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                          style={{ backgroundImage: `url(${tile.image})` }}
                        />
                        {isCurrent && (
                          <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#D4AF37] text-[#141414] flex items-center justify-center font-bold text-xs shadow-md">
                            ✓
                          </div>
                        )}
                      </div>

                      <div>
                        <p className="text-xs font-bold text-[#FAF8F5] truncate group-hover:text-[#D4AF37] transition-colors">
                          {tile.name}
                        </p>
                        <p className="text-[10px] text-[#C5A880] truncate mt-0.5">
                          {tile.dimensions} • {tile.finish}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
