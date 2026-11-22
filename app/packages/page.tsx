import { Metadata } from "next";
import Link from "next/link";
import { PACKAGES } from "@/data/packages";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import {
  CheckCircle2,
  ArrowRight,
  Sparkles,
  HelpCircle,
  PlusCircle,
  ShieldCheck,
  CreditCard,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Turnkey Digital Agency Packages",
  description:
    "Curated agency packages from BIGBEN Designs Limited: Startup Digital Brand Pack, Restaurant Digital Menu & Social Pack, Monthly AI Video Pack, and Career Boost CV Pack.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/packages",
  },
};

export default function PackagesPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "Packages", item: "https://bigbendesigns.co.uk/packages" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Turnkey Packaging</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Curated Agency Packages.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Eliminate project guesswork. We bundled our most demanded services into four structured, high-value packages tailored to startups, hospitality venues, social video brands, and ambitious professionals.
          </p>

          <div className="p-3.5 rounded-xl bg-brand-card/80 border border-brand-border text-xs text-slate-400 max-w-xl mx-auto flex items-center justify-center gap-2">
            <CreditCard className="w-4 h-4 text-brand-orange shrink-0" />
            <span>
              All packages feature configurable scope placeholders until final client sign-off. Online checkout and Stripe payments are prepared in architecture.
            </span>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${
                pkg.isPopular
                  ? "bg-brand-surface border-2 border-brand-orange shadow-2xl relative"
                  : "bg-brand-surface border border-brand-border hover:border-slate-700 shadow-xl"
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-3.5 right-8">
                  <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-orange text-white shadow-md">
                    Recommended Startup Choice
                  </span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {pkg.badge}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                    {pkg.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-brand-orange font-semibold mt-1">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Pricing Placeholder Box */}
                <div className="p-4 rounded-2xl bg-brand-card border border-brand-border flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">
                      Pricing Status
                    </div>
                    <div className="text-sm font-bold text-white mt-0.5">
                      {pkg.priceNote}
                    </div>
                  </div>
                  {pkg.priceEstimate && (
                    <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-md bg-brand-surface border border-brand-border text-brand-orange">
                      {pkg.priceEstimate}
                    </span>
                  )}
                </div>

                <p className="text-slate-300 text-sm leading-relaxed">{pkg.description}</p>

                {/* Ideal For */}
                <div className="text-xs text-slate-300">
                  <strong className="text-white">Ideal For:</strong> {pkg.idealFor}
                </div>

                {/* Key Deliverables */}
                <div className="space-y-2 pt-2 border-t border-brand-border/60">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    Core Deliverables
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                    {pkg.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* What's Included */}
                <div className="space-y-2 pt-2 border-t border-brand-border/60">
                  <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                    What&apos;s Included In The Process
                  </div>
                  <ul className="space-y-1 text-xs text-slate-400">
                    {pkg.whatsIncluded.map((w, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-1.5 shrink-0" />
                        <span className="leading-snug">{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Optional Extras */}
                {pkg.optionalExtras.length > 0 && (
                  <div className="space-y-2 pt-2 border-t border-brand-border/60">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                      <PlusCircle className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Available Upgrades &amp; Extras</span>
                    </div>
                    <ul className="space-y-1 text-xs text-slate-400">
                      {pkg.optionalExtras.map((e, i) => (
                        <li key={i} className="flex items-center gap-1.5">
                          <span className="text-slate-600">+</span>
                          <span>{e}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-8 mt-8 border-t border-brand-border/60 flex flex-col sm:flex-row items-center gap-4">
                <Link
                  href={`/contact?package=${pkg.slug}`}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white text-sm font-bold shadow-lg shadow-brand-orange/20 transition-all"
                >
                  <span>{pkg.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Trust banner */}
        <div className="mt-16 p-6 rounded-2xl bg-brand-surface border border-brand-border flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              All packages include full intellectual property rights assignment upon project completion.
            </span>
          </div>
          <div>
            Need something tailored?{" "}
            <Link href="/contact" className="text-brand-orange hover:underline font-semibold">
              Build a custom quote &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

