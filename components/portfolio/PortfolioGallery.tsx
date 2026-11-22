"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import {
  PORTFOLIO_ITEMS,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategory,
  type PortfolioItem,
} from "@/data/portfolio";
import {
  ArrowRight,
  Eye,
  Play,
  X,
  CheckCircle2,
  AlertCircle,
  Film,
  Sparkles,
  Maximize2,
  Volume2,
} from "lucide-react";

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const filteredItems =
    activeCategory === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
        {PORTFOLIO_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id as PortfolioCategory)}
              className={`px-4 py-2.5 min-h-[42px] flex items-center rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-brand-orange text-white shadow-lg shadow-brand-orange/30 scale-105"
                  : "bg-brand-navy hover:bg-brand-surfaceDark text-slate-300 border border-white/10"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid with Motion */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <AnimatePresence>
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={item.id}
              data-testid={`portfolio-card-${item.id}`}
              onMouseEnter={() => setHoveredItemId(item.id)}
              onMouseLeave={() => setHoveredItemId(null)}
              className="group rounded-3xl bg-brand-navy border border-white/10 overflow-hidden hover:border-brand-primary/50 transition-all duration-300 flex flex-col hover:-translate-y-1 shadow-xl"
            >
              {/* Image / Preview Container */}
              <div
                className="relative aspect-[16/10] bg-black overflow-hidden cursor-pointer"
                onClick={() => setSelectedItem(item)}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95 group-hover:brightness-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-70" />

                {/* Tag Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-brand-black/80 backdrop-blur-md text-brand-orange border border-white/10">
                    {item.categoryLabel}
                  </span>
                </div>

                {/* Demonstration Concept Badge */}
                {item.isDemonstrationAsset && (
                  <div className="absolute top-4 right-4 z-10">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-medium bg-black/80 text-slate-400 border border-white/10">
                      Concept
                    </span>
                  </div>
                )}

                {/* Hover Video Preview Indicator */}
                {item.videoUrl && (
                  <div className="absolute bottom-3 left-4 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-[10px] text-white/90 border border-white/10">
                    <Film className="w-3 h-3 text-brand-orange" />
                    <span>Video Showcase</span>
                  </div>
                )}

                {/* Hover Overlay Button */}
                <div className="absolute inset-0 bg-brand-black/50 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-brand-black text-xs font-bold shadow-2xl transition-transform group-hover:scale-105">
                    {item.videoUrl ? <Play className="w-3.5 h-3.5 fill-black" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{item.videoUrl ? "Play Showcase" : "Inspect Project"}</span>
                  </span>
                </div>
              </div>

              {/* Card Meta */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <span className="text-xs text-slate-400 font-mono block mb-1">
                    {item.clientType}
                  </span>
                  <h3 className="text-lg font-bold text-white group-hover:text-brand-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-2 line-clamp-2 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                {/* Deliverables snippet */}
                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-1.5">
                  {item.deliverables.slice(0, 3).map((d, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Accessible Lightbox Modal Inspector */}
      <AnimatePresence>
        {selectedItem && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl rounded-3xl bg-brand-navy border border-white/15 overflow-hidden shadow-2xl my-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between bg-black/40">
                <div className="flex items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-orange/20 text-brand-orange border border-brand-orange/30">
                    {selectedItem.categoryLabel}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {selectedItem.clientType}
                  </span>
                </div>
                <button
                  type="button"
                  data-testid="close-modal-btn"
                  onClick={() => setSelectedItem(null)}
                  className="p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Media Preview / Video Player Container */}
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy via-transparent to-transparent opacity-80" />
                
                {/* Video Play Overlay */}
                {selectedItem.videoUrl && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-brand-orange text-white flex items-center justify-center shadow-[0_0_30px_rgba(255,101,31,0.6)]">
                      <Play className="w-7 h-7 fill-white translate-x-0.5" />
                    </div>
                  </div>
                )}
              </div>

              {/* Modal Details */}
              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3 id="modal-project-title" className="text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedItem.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 mt-2 leading-relaxed">
                    {selectedItem.summary}
                  </p>
                </div>

                {/* Demonstration Disclosure Banner */}
                {selectedItem.isDemonstrationAsset && (
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-950/40 border border-blue-900/50 text-xs text-blue-200">
                    <AlertCircle className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                    <p>
                      <strong>Demonstration & Concept Preview:</strong> This project represents a verified creative capability and architectural prototype engineered by BIGBEN Designs Limited. Client privacy is strictly protected.
                    </p>
                  </div>
                )}

                {/* Key Deliverables */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    Project Deliverables:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedItem.deliverables.map((del, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-brand-orange shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Modal Footer CTAs */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <Link
                    href={`/contact?service=${selectedItem.category}`}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-brand-orange/20"
                  >
                    <span>Quote Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <button
                    type="button"
                    data-testid="bottom-close-modal-btn"
                    onClick={() => setSelectedItem(null)}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 text-xs sm:text-sm font-semibold transition-colors text-center"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
