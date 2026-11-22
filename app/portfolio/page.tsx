import { Metadata } from "next";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import { Sparkles, Info } from "lucide-react";

export const metadata: Metadata = {
  title: "Creative Portfolio & Client Showcase",
  description:
    "Explore websites, custom web apps, AI promotional video reels, vector branding, restaurant QR menus, and ATS CV transformations by BIGBEN Designs Limited.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/portfolio",
  },
};

export default function PortfolioPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "Portfolio", item: "https://bigbendesigns.co.uk/portfolio" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-12">
          <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Editorial Showcase</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Work &amp; Concepts.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            A filterable curation of bespoke digital platforms, viral vertical video campaigns,
            vector identity systems, contactless restaurant menus, and ATS career makeovers.
          </p>

          <div className="p-4 rounded-2xl bg-brand-surface border border-brand-border text-xs text-slate-300 flex items-start gap-3">
            <Info className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
            <div>
              <strong className="text-white">Demonstration Assets Notice:</strong> Visual assets displayed in this showcase demonstrate our architectural capabilities, layout standards, and creative directions. Commercial client production assets are being integrated via Aisha’s creative pipeline.
            </div>
          </div>
        </div>

        {/* Filterable Gallery */}
        <PortfolioGallery />
      </div>
    </div>
  );
}

