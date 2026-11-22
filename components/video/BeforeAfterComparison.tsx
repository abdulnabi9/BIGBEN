"use client";

import { useState, useRef, useCallback } from "react";
import { Sparkles, Sliders } from "lucide-react";

interface BeforeAfterComparisonProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  title: string;
  subtitle: string;
}

export function BeforeAfterComparison({
  beforeImage,
  afterImage,
  beforeLabel = "Original / Log Footage",
  afterLabel = "BIGBEN Colour Grade & Retouch",
  title,
  subtitle,
}: BeforeAfterComparisonProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      handleMove(e.clientX);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-12 rounded-2xl overflow-hidden border border-white/10 bg-brand-navy shadow-2xl">
      <div className="p-6 md:p-8 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-orange mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Interactive Comparison</span>
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-white">{title}</h3>
          <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/10 self-start md:self-auto">
          <Sliders className="w-3.5 h-3.5 text-brand-primary" />
          <span>Drag slider to compare</span>
        </div>
      </div>

      <div
        ref={containerRef}
        className="relative w-full aspect-[16/9] md:aspect-[21/9] select-none cursor-ew-resize overflow-hidden bg-black"
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
      >
        {/* After Image (Full width background) */}
        <img
          src={afterImage}
          alt={afterLabel}
          className="absolute inset-0 w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-4 right-4 z-10 px-3 py-1 text-xs font-semibold text-white bg-black/70 backdrop-blur-md rounded-full border border-white/10">
          {afterLabel}
        </div>

        {/* Before Image (Clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeLabel}
            className="absolute inset-0 w-full h-full object-cover filter contrast-90 brightness-90 saturate-50"
            loading="lazy"
          />
          <div className="absolute top-4 left-4 z-10 px-3 py-1 text-xs font-semibold text-white bg-black/70 backdrop-blur-md rounded-full border border-white/10">
            {beforeLabel}
          </div>
        </div>

        {/* Divider Line & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-brand-orange z-20 shadow-[0_0_15px_rgba(255,101,31,0.8)]"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 bg-brand-orange rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white">
            <div className="flex items-center gap-0.5">
              <span className="text-[10px] font-bold">◀</span>
              <span className="text-[10px] font-bold">▶</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

