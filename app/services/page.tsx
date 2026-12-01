import { Metadata } from "next";
import Link from "next/link";
import { SERVICE_CATEGORIES } from "@/data/services";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import {
  Globe,
  Video,
  Palette,
  Search,
  Award,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Layers,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Creative & Digital Services Directory",
  description:
    "Comprehensive digital services from BIGBEN Designs Limited: Custom Next.js web applications, QR digital menus, AI video generation, print-ready vector branding, SEO audits, and ATS CV makeovers.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/services",
  },
};

const CATEGORY_ICONS: Record<string, any> = {
  "web-app": Globe,
  "ai-video": Video,
  "graphic-design": Palette,
  seo: Search,
  "cv-career": Award,
};

export default function ServicesPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "Services", item: "https://bigbendesigns.co.uk/services" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            Services &amp; Capabilities
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Integrated Digital &amp; Creative Solutions.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Every service is engineered for commercial performance, visual distinction, and measurable returns. Delivered 100% online across the UK and internationally.
          </p>

          {/* Quick Category Anchors */}
          <div className="flex flex-wrap gap-2 pt-2">
            {SERVICE_CATEGORIES.map((cat) => (
              <a
                key={cat.id}
                href={`#${cat.anchor}`}
                className="px-3.5 py-1.5 rounded-full bg-brand-surface hover:bg-brand-card border border-brand-border text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                {cat.title}
              </a>
            ))}
          </div>
        </div>

        {/* Categories Sections */}
        <div className="space-y-24">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.slug] || Globe;
            const isGraphicDesign = cat.slug === "graphic-design";

            return (
              <section
                key={cat.id}
                id={cat.anchor}
                className="scroll-mt-28 space-y-8 border-t border-brand-border/60 pt-16"
              >
                {/* Category Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div className="space-y-2 max-w-2xl">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-brand-card text-brand-orange border border-brand-border">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                        {cat.badge}
                      </span>
                    </div>
                    <h2 className="text-3xl font-extrabold text-white">{cat.title}</h2>
                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                      {cat.summary}
                    </p>
                  </div>

                  <Link
                    href={`/contact?service=${cat.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-surface hover:bg-brand-card border border-brand-border text-xs sm:text-sm font-semibold text-white hover:text-brand-orange transition-colors self-start md:self-end"
                  >
                    <span>Quote All {cat.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Specialist AI Studio Banner */}
                {cat.slug === "ai-video" && (
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-brand-royal/25 to-brand-navy border border-brand-azure/40 text-slate-200 text-xs sm:text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 text-brand-orange shrink-0" />
                      <div>
                        <strong className="text-white block font-semibold">
                          SPECIALIST CREATIVE VIDEO SUITE AVAILABLE:
                        </strong>
                        Explore our dark cinematic hero, multi-track video timeline, 8 production pillars, and interactive before/after colour grading.
                      </div>
                    </div>
                    <Link
                      href="/services/ai-video-editing"
                      className="px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-xs shrink-0 self-start sm:self-auto transition-all shadow-[0_0_15px_rgba(255,101,31,0.3)]"
                    >
                      Open AI Video Studio →
                    </Link>
                  </div>
                )}

                {/* Print-Ready Disclaimer Banner for Graphic Design Category */}
                {isGraphicDesign && (
                  <div className="p-5 rounded-2xl bg-brand-amber/10 border border-brand-amber/35 text-slate-200 text-xs sm:text-sm flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-brand-amber shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white block font-semibold mb-0.5">
                        IMPORTANT NOTICE REGARDING PRINT WORK:
                      </strong>
                      BIGBEN Designs Limited supplies all logo kits, business cards, restaurant menus, brochures, and banners as
                      <strong> high-resolution, print-ready digital files only</strong> (300 DPI CMYK vector PDFs with bleeds and crop marks).
                      Physical printing, manufacturing, paper stock, and courier delivery are NOT included.
                    </div>
                  </div>
                )}

                {/* Service Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {cat.services.map((service) => (
                    <div
                      key={service.id}
                      className="rounded-3xl bg-brand-surface border border-brand-border p-6 flex flex-col justify-between hover:border-slate-700 transition-all duration-200 shadow-lg group hover:-translate-y-1"
                    >
                      <div className="space-y-4">
                        <div>
                          <h3 className="text-xl font-bold text-white group-hover:text-brand-orange transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs text-brand-orange/90 font-medium mt-1">
                            {service.tagline}
                          </p>
                        </div>

                        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                          {service.description}
                        </p>

                        {/* Benefits */}
                        <div className="space-y-2 pt-2 border-t border-brand-border/60">
                          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                            Key Advantages
                          </div>
                          <ul className="space-y-1 text-xs text-slate-300">
                            {service.benefits.map((b, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-brand-azure shrink-0 mt-0.5" />
                                <span className="leading-tight">{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Deliverables */}
                        <div className="space-y-2 pt-2 border-t border-brand-border/60">
                          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                            What You Receive
                          </div>
                          <ul className="space-y-1 text-xs text-slate-400">
                            {service.deliverables.map((d, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 mt-1.5 shrink-0" />
                                <span className="leading-tight">{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="pt-6 mt-6 border-t border-brand-border/60 flex items-center justify-between">
                        <Link
                          href={`/contact?service=${service.id}`}
                          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-brand-card hover:bg-brand-orange text-white text-xs font-bold transition-all shadow group-hover:bg-brand-orange"
                        >
                          <span>Request Quotation</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 p-8 sm:p-12 rounded-3xl bg-hero-gradient border border-brand-border text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Need a Custom Combination of Services?
          </h2>
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto">
            Our multi-step quotation generator allows you to tick multiple services across Web, AI Video, Branding, SEO, and CVs.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm shadow-xl transition-all"
          >
            <span>Configure Custom Scope</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

