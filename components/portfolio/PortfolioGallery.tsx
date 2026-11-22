"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_ITEMS, PORTFOLIO_CATEGORIES, type PortfolioCategory, type PortfolioItem } from "@/data/portfolio";
import { ArrowRight, Eye, Play, X, CheckCircle2, AlertCircle } from "lucide-react";

export function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("all");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const filteredItems = activeCategory === "all"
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
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? "bg-brand-orange text-white shadow-lg shadow-brand-orange/20"
                  : "bg-brand-surface hover:bg-brand-card text-slate-300 border border-brand-border"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            data-testid={`portfolio-card-${item.id}`}
            className="group rounded-3xl bg-brand-surface border border-brand-border overflow-hidden hover:border-slate-700 transition-all duration-300 flex flex-col hover:-translate-y-1 shadow-lg"
          >
            {/* Image / Preview Container */}
            <div
              className="relative aspect-[16/10] bg-slate-900 overflow-hidden cursor-pointer"
              onClick={() => setSelectedItem(item)}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />

              {/* Tag Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-brand-dark/80 backdrop-blur-md text-brand-orange border border-brand-border">
                  {item.categoryLabel}
                </span>
              </div>

              {/* Demonstration Concept Badge */}
              {item.isDemonstrationAsset && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="px-2.5 py-0.5 rounded-md text-[10px] font-medium bg-slate-900/90 text-slate-400 border border-slate-700">
                    Concept
                  </span>
                </div>
              )}

              {/* Hover Overlay Button */}
              <div className="absolute inset-0 bg-brand-dark/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-brand-dark text-xs font-bold shadow-lg">
                  {item.videoUrl ? <Play className="w-3.5 h-3.5 fill-current" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>Inspect Project</span>
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="space-y-2 cursor-pointer" onClick={() => setSelectedItem(item)}>
                <div className="text-xs text-slate-400 font-medium">{item.clientType}</div>
                <h3 className="text-lg font-bold text-white group-hover:text-brand-orange transition-colors">
                  {item.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed line-clamp-2">
                  {item.summary}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-brand-border/60 flex items-center justify-between">
                <button
                  type="button"
                  data-testid={`view-details-${item.id}`}
                  onClick={() => setSelectedItem(item)}
                  className="text-xs font-semibold text-slate-300 hover:text-brand-orange transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <Link
                  href={`/contact?service=${item.category}`}
                  className="text-xs text-slate-400 hover:text-white transition-colors"
                >
                  Quote Similar &rarr;
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Inspector */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          data-testid="portfolio-modal"
          className="fixed inset-0 z-50 bg-brand-dark/80 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center animate-in fade-in duration-200"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-brand-surface border border-brand-border rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              data-testid="close-modal-btn"
              onClick={() => setSelectedItem(null)}
              className="absolute top-5 right-5 z-30 p-2 rounded-full bg-brand-card text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-6">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-900 border border-brand-border">
                <Image
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-card text-brand-orange">
                    {selectedItem.categoryLabel}
                  </span>
                  <span className="text-xs text-slate-400">• {selectedItem.clientType}</span>
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedItem.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{selectedItem.summary}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                  Key Deliverables
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedItem.deliverables.map((d, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedItem.isDemonstrationAsset && (
                <div className="p-3 rounded-xl bg-brand-navy/60 border border-brand-border text-xs text-slate-400 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                  <span>
                    Demonstration showcase asset. Live commercial assets for client case studies are managed via our central asset pipeline.
                  </span>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <Link
                  href={`/contact?service=${selectedItem.category}`}
                  onClick={() => setSelectedItem(null)}
                  className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold text-sm transition-all"
                >
                  <span>Request Quotation for Similar Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  data-testid="bottom-close-modal-btn"
                  onClick={() => setSelectedItem(null)}
                  className="w-full sm:w-auto px-5 py-3 rounded-full bg-brand-card text-slate-300 hover:text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
