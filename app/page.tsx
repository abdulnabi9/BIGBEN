import Link from "next/link";
import { Hero } from "@/components/home/Hero";
import { IntroSection } from "@/components/home/IntroSection";
import { ServicePillars } from "@/components/home/ServicePillars";
import { AiVideoShowcase } from "@/components/home/AiVideoShowcase";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FaqSection } from "@/components/home/FaqSection";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { PACKAGES } from "@/data/packages";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap, Laptop, Clock, FileCheck } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* 1. Hero Section (Official Logo + Main Tagline) */}
      <Hero />

      {/* 2. Agency Introduction (Who We Are & Value Delivered) */}
      <IntroSection />

      {/* 3. Five Major Service Pillars (Clean, Structured & Navigable) */}
      <ServicePillars />

      {/* 3. Featured Portfolio Gallery */}
      <section className="py-20 md:py-28 bg-brand-surface/40 border-t border-brand-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
                Recent Work & Concepts
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Crafted for Impact.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                Explore a curation of high-performance web platforms, viral AI reels, vector brand systems, and contactless QR restaurant menus.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-orange hover:text-brand-orangeHover transition-colors self-start md:self-end"
            >
              <span>View Complete Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <PortfolioGallery />
        </div>
      </section>

      {/* 4. Why Choose BIGBEN Designs */}
      <section className="py-20 md:py-28 bg-brand-dark relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
              The BIGBEN Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Why Forward-Thinking Businesses Choose Us.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              We cut through typical agency bureaucracy with direct digital access, predictable milestones, and uncompromised British craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-brand-surface border border-brand-border space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-card flex items-center justify-center text-brand-orange border border-brand-border">
                <Laptop className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">100% Online Efficiency</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Zero bloated overheads. No expensive Mayfair lease costs baked into your invoices. You get Tier-1 agency quality delivered directly to your inbox and staging links.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-surface border border-brand-border space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-card flex items-center justify-center text-brand-orange border border-brand-border">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Engineering-Grade Speed</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                We engineer modern Next.js websites that render in milliseconds and pass Google Core Web Vitals with 90+ PageSpeed metrics, driving higher organic visibility.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-surface border border-brand-border space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-card flex items-center justify-center text-brand-orange border border-brand-border">
                <FileCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Print-Ready Clarity</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Complete transparency. All graphic and menu designs are delivered as press-ready 300 DPI CMYK vector PDFs. Upload to any commercial printer with zero file headaches.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-surface border border-brand-border space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-card flex items-center justify-center text-brand-orange border border-brand-border">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Predictable Rapid Delivery</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                From 3-day turnaround on executive CV kits to 2-week turnarounds on full brand-and-web launches, we adhere strictly to agreed milestones.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-surface border border-brand-border space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-card flex items-center justify-center text-brand-orange border border-brand-border">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Statutory Integrity</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Active British private limited company incorporated on 13 December 2021 (Company No. 13798421). Clean contracts, full IP transfer, and UK GDPR data compliance.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-brand-surface border border-brand-border space-y-4">
              <div className="w-12 h-12 rounded-xl bg-brand-card flex items-center justify-center text-brand-orange border border-brand-border">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Turnkey Packages</h3>
              <p className="text-slate-300 text-sm leading-relaxed">
                Clear deliverable roadmaps for startups, restaurants, social video marketing, and executive job-seekers with no hidden surprises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. AI Video Showcase */}
      <AiVideoShowcase />

      {/* 6. Curated Packages Preview */}
      <section className="py-20 md:py-28 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
              Structured Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
              Featured Agency Packages
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Curated service bundles designed for immediate impact and commercial ROI.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 ${
                  pkg.isPopular
                    ? "bg-brand-surface border-2 border-brand-orange shadow-2xl relative"
                    : "bg-brand-surface/60 border border-brand-border hover:border-slate-700"
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-orange text-white">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {pkg.badge}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{pkg.title}</h3>
                  </div>

                  <div className="p-3 rounded-xl bg-brand-card/80 border border-brand-border/60">
                    <div className="text-xs text-slate-400 font-medium">Pricing Status:</div>
                    <div className="text-xs font-semibold text-brand-orange mt-0.5">
                      {pkg.priceNote}
                    </div>
                  </div>

                  <p className="text-slate-300 text-xs leading-relaxed">{pkg.tagline}</p>

                  <div className="space-y-2 pt-2 border-t border-brand-border/60">
                    <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Included Deliverables:
                    </div>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {pkg.deliverables.slice(0, 4).map((d, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-brand-azure shrink-0 mt-0.5" />
                          <span className="leading-tight">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-border/60">
                  <Link
                    href={`/contact?package=${pkg.slug}`}
                    className={`w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-bold transition-all ${
                      pkg.isPopular
                        ? "bg-brand-orange hover:bg-brand-orangeHover text-white shadow-lg"
                        : "bg-brand-card hover:bg-slate-800 text-white border border-brand-border"
                    }`}
                  >
                    <span>Get This Package</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-brand-orange transition-colors"
            >
              <span>Explore Complete Package Details &amp; Add-ons</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. How We Work (Process) */}
      <ProcessSection />

      {/* 8. Frequently Asked Questions */}
      <FaqSection />

      {/* 9. Final Conversion CTA Banner */}
      <section className="py-20 md:py-28 bg-hero-gradient relative overflow-hidden border-t border-brand-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-surface border border-brand-border text-xs font-semibold text-slate-300">
            <span className="w-2 h-2 rounded-full bg-brand-azure" />
            <span>Accepting New UK &amp; International Projects</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Ready to Bring Your Digital Vision to Life?
          </h2>

          <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Generate an instant, zero-obligation quotation customized to your project scope in less than 2 minutes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white bg-brand-orange hover:bg-brand-orangeHover shadow-xl shadow-brand-orange/30 hover:-translate-y-0.5 active:translate-y-0 transition-all"
            >
              <span>Start Your Quotation</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-slate-200 bg-brand-surface hover:bg-brand-card border border-brand-border transition-colors"
            >
              <span>Browse All Services</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

