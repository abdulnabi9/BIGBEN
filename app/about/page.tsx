import { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import { ShieldCheck, Globe, Zap, ArrowRight, Laptop, Award, Compass, HeartHandshake } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | British Digital Creative Agency",
  description:
    "BIGBEN Designs Limited: Incorporated 13 December 2021 (Co. No. 13798421). A 100% online British creative agency delivering bespoke digital engineering, AI video, and branding worldwide.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/about",
  },
};

export default function AboutPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "About", item: "https://bigbendesigns.co.uk/about" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            About BIGBEN Designs Limited
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight">
            The 100% Online British Creative Agency.
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Founded with a singular vision: to dismantle the bloated overheads and sluggish timelines of traditional agencies, delivering world-class digital craftsmanship directly to businesses worldwide.
          </p>
        </div>

        {/* Company Incorporation Facts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="p-6 rounded-3xl bg-brand-surface border border-brand-border space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Incorporation Date</div>
            <div className="text-2xl font-extrabold text-white">13 December 2021</div>
            <p className="text-xs text-slate-400">
              Incorporated as an active private limited company under the Companies Act in England &amp; Wales.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-brand-surface border border-brand-border space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Companies House ID</div>
            <div className="text-2xl font-mono font-extrabold text-brand-orange">13798421</div>
            <p className="text-xs text-slate-400">
              Statutory verification on the official UK government registrar with full corporate compliance.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-brand-surface border border-brand-border space-y-2">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">Delivery Model</div>
            <div className="text-2xl font-extrabold text-white">100% Online-First</div>
            <p className="text-xs text-slate-400">
              Serving ambitious businesses and executives across London, the UK, and international markets.
            </p>
          </div>
        </div>

        {/* Story & Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start mb-24">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Our Story &amp; Philosophy</h2>
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Traditional creative agencies often prioritise their own prestige over the client’s commercial outcomes. Elaborate pitches, multi-tiered account executives, and Mayfair office expenses frequently inflate budgets and drag project timelines into months.
              </p>
              <p>
                <strong>BIGBEN Designs Limited</strong> was conceived to reverse that model. By operating exclusively as a streamlined, 100% online digital agency, we focus every hour of effort where it matters most: on pure design, precision software engineering, AI video innovation, and conversion rate optimisation.
              </p>
              <p>
                Whether building a bespoke Next.js web application, generating an AI promotional spokesperson for a global product launch, or designing ATS-compliant executive CVs, we combine British aesthetic restraint with high-calibre technical execution.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">The Pillars We Stand By</h2>

            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-brand-card text-brand-orange shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base">Engineering Without Bloat</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    We refuse to build fragile, slow WordPress sites with dozens of unstable plugins. We hand-craft blazing-fast Next.js code that achieves 90+ PageSpeed scores.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-brand-card text-brand-orange shrink-0">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base">Uncompromising Transparency</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    Zero hidden fees. All graphic design is delivered as press-ready digital vector files with exact print specifications. You always own 100% of your intellectual property.
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border flex items-start gap-4">
                <div className="p-2.5 rounded-xl bg-brand-card text-brand-orange shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base">Direct Creative Collaboration</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                    You interface directly with senior software architects and creative specialists. No message relay through non-technical account handlers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statutory & Location Notice */}
        <div className="p-8 rounded-3xl bg-brand-surface/80 border border-brand-border space-y-4">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Corporate Governance &amp; Registered Details</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-300">
            <div>
              <p>
                <strong>Company Name:</strong> BIGBEN Designs Limited
              </p>
              <p>
                <strong>Company Number:</strong> 13798421
              </p>
              <p>
                <strong>Jurisdiction:</strong> England &amp; Wales
              </p>
              <p>
                <strong>Incorporation:</strong> 13 December 2021
              </p>
            </div>
            <div>
              <p>
                <strong>Registered Office (Companies House):</strong>
                <br />
                Flat 50, New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ
              </p>
              <p className="text-amber-400/90 text-xs mt-1">
                (Address note for client verification: brief noted &ldquo;New Bell House, 4 Earl Haig Close, Hounslow, London, UK, TW4 7BZ&rdquo; — statutory filing lists Flat 50).
              </p>
              <p className="mt-2">
                <strong>Official Email:</strong>{" "}
                <a href="mailto:hello@bigbendesigns.co.uk" className="text-brand-orange hover:underline">
                  hello@bigbendesigns.co.uk
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-base shadow-xl transition-all"
          >
            <span>Partner With BIGBEN Designs</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

