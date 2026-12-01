"use client";

import { useState } from "react";
import Link from "next/link";
import { SERVICE_CATEGORIES } from "@/data/services";
import { PACKAGES } from "@/data/packages";
import {
  Globe,
  Video,
  Palette,
  Search,
  Award,
  ArrowRight,
  Check,
  AlertCircle,
  Film,
  Layers,
} from "lucide-react";

const ICON_MAP: Record<string, typeof Globe> = {
  "web-app": Globe,
  "ai-video": Video,
  "graphic-design": Palette,
  seo: Search,
  "cv-career": Award,
};

export function ServicePillars() {
  const [activeTab, setActiveTab] = useState<string>("all");

  const activeCategory = SERVICE_CATEGORIES.find((cat) => cat.slug === activeTab);

  return (
    <section id="services-overview" className="py-20 md:py-28 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            <Layers className="w-3.5 h-3.5 text-brand-azure" />
            <span>Structured Capabilities Directory</span>
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Explore What We Offer. <br />
            <span className="text-brand-azure">Clear. Structured. Built to Scale.</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Select a discipline below to jump directly to its services and deliverables, or review all five agency
            pillars at a glance.
          </p>
        </div>

        {/* Category Filter / Quick Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Service discipline filter"
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "all"}
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2.5 min-h-[42px] rounded-full text-xs sm:text-sm font-bold transition-all border ${
              activeTab === "all"
                ? "bg-brand-orange text-white border-brand-orange shadow-[0_0_20px_rgba(255,101,31,0.3)]"
                : "bg-brand-surface text-slate-300 border-brand-border hover:border-brand-azure/50 hover:text-white"
            }`}
          >
            All 5 Pillars (Overview)
          </button>

          {SERVICE_CATEGORIES.map((cat, idx) => {
            const isSelected = activeTab === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveTab(cat.slug)}
                className={`px-4 py-2.5 min-h-[42px] rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                  isSelected
                    ? "bg-brand-royal text-white border-brand-azure shadow-[0_0_20px_rgba(0,153,221,0.28)]"
                    : "bg-brand-surface text-slate-300 border-brand-border hover:border-brand-azure/50 hover:text-white"
                }`}
              >
                <span className="text-brand-amber mr-1.5 font-mono text-[11px]">0{idx + 1}.</span>
                {cat.title}
              </button>
            );
          })}
        </div>

        {/* View A: Structured Overview of All 5 Pillars */}
        {activeTab === "all" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {SERVICE_CATEGORIES.map((cat, idx) => {
                const Icon = ICON_MAP[cat.slug] || Globe;
                return (
                  <div
                    key={cat.id}
                    className="rounded-3xl bg-brand-surface border border-brand-border p-7 hover:border-brand-azure/50 transition-all duration-300 flex flex-col justify-between group shadow-xl"
                  >
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl bg-brand-card border border-brand-border flex items-center justify-center text-brand-orange group-hover:scale-105 transition-transform">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-mono font-bold text-brand-azure bg-brand-royal/15 border border-brand-azure/25 px-2.5 py-1 rounded-full">
                          0{idx + 1} • {cat.services.length} Services
                        </span>
                      </div>

                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-amber">
                          {cat.badge}
                        </span>
                        <h3 className="text-xl font-bold text-white mt-1 group-hover:text-brand-azure transition-colors">
                          {cat.title}
                        </h3>
                      </div>

                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{cat.summary}</p>

                      <div className="pt-3 border-t border-brand-border space-y-2.5">
                        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                          Included Services
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-200">
                          {cat.services.map((s) => (
                            <li key={s.id} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                              <Link
                                href={`/contact?service=${s.id}`}
                                className="hover:text-brand-azure transition-colors leading-snug"
                              >
                                {s.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {cat.slug === "graphic-design" && (
                        <div className="p-2.5 rounded-xl bg-brand-amber/10 border border-brand-amber/25 text-[11px] text-slate-200 flex items-start gap-2">
                          <AlertCircle className="w-3.5 h-3.5 text-brand-amber shrink-0 mt-0.5" />
                          <span>Supplied as high-res print-ready digital files only (300 DPI CMYK PDFs).</span>
                        </div>
                      )}
                    </div>

                    <div className="pt-4 mt-5 border-t border-brand-border flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab(cat.slug)}
                        className="inline-flex items-center gap-1.5 min-h-[40px] py-2 text-xs sm:text-sm font-bold text-white hover:text-brand-orange transition-colors"
                      >
                        <span>Inspect Services</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                      <Link
                        href={`/services#${cat.anchor}`}
                        className="inline-flex items-center min-h-[40px] py-2 text-xs font-semibold text-brand-azure hover:underline"
                      >
                        Full Details
                      </Link>
                    </div>
                  </div>
                );
              })}

              {/* Turnkey Packages Summary Card (completes the 6th slot cleanly) */}
              <div className="rounded-3xl bg-gradient-to-br from-brand-card via-brand-surface to-brand-navy border border-brand-orange/45 p-7 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-36 h-36 bg-brand-orange/15 rounded-full blur-2xl pointer-events-none" />

                <div className="space-y-5 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-orange text-white">
                      Turnkey Bundles
                    </span>
                    <span className="text-xs font-mono font-bold text-brand-amber">4 Curated Packs</span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-white">Ready-to-Launch Agency Packages</h3>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    Prefer an all-in-one bundle? Choose one of our structured packages built for startups, hospitality
                    venues, social video brands, and executive careers.
                  </p>

                  <ul className="space-y-2 text-xs text-slate-200 pt-2 border-t border-brand-border">
                    {PACKAGES.map((pkg) => (
                      <li key={pkg.id} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange shrink-0" />
                        <Link
                          href={`/contact?package=${pkg.slug}`}
                          className="hover:text-brand-amber transition-colors"
                        >
                          {pkg.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-6 mt-6 relative z-10">
                  <Link
                    href="/packages"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-all shadow-lg"
                  >
                    <span>Explore All Packages</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* View B: Focused Service Breakdown for Selected Discipline */}
        {activeCategory && (
          <div className="space-y-8">
            <div className="p-6 sm:p-8 rounded-3xl bg-brand-navy border border-brand-azure/35 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/25 text-brand-azure border border-brand-azure/30">
                    {activeCategory.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    {activeCategory.services.length} structured offerings
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{activeCategory.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{activeCategory.summary}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                {activeCategory.slug === "ai-video" && (
                  <Link
                    href="/services/ai-video-editing"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-royal hover:bg-brand-blue text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <Film className="w-4 h-4 text-brand-amber" />
                    <span>Open AI Video Studio</span>
                  </Link>
                )}
                <Link
                  href={`/services#${activeCategory.anchor}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-surface hover:bg-brand-card border border-brand-border text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Full Specifications</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/contact?service=${activeCategory.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Quote This Pillar</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeCategory.services.map((service) => (
                <div
                  key={service.id}
                  className="rounded-3xl bg-brand-surface border border-brand-border p-6 flex flex-col justify-between hover:border-brand-azure/45 transition-all shadow-lg"
                >
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-lg font-bold text-white">{service.title}</h4>
                      <p className="text-xs text-brand-amber font-medium mt-1">{service.tagline}</p>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{service.description}</p>
                    <ul className="space-y-1.5 pt-3 border-t border-brand-border text-xs text-slate-300">
                      {service.deliverables.slice(0, 3).map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-azure shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-5 mt-5 border-t border-brand-border flex items-center justify-between gap-2">
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-card hover:bg-brand-orange text-white text-xs font-bold border border-brand-border hover:border-brand-orange transition-all"
                    >
                      <span>Request Quotation</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
