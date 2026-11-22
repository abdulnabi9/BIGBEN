import Link from "next/link";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Mail, ShieldCheck, AlertCircle, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-brand-dark border-t border-brand-border text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo />
            <p className="text-slate-300 text-sm max-w-sm leading-relaxed">
              Premium British digital creative agency. Delivering bespoke websites, web applications,
              AI video production, vector brand identity, and ATS career services to UK and international clients.
            </p>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href="mailto:hello@bigbendesigns.co.uk"
                className="inline-flex items-center gap-2 text-white hover:text-brand-orange transition-colors font-medium text-sm"
              >
                <Mail className="w-4 h-4 text-brand-orange" />
                <span>hello@bigbendesigns.co.uk</span>
              </a>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                <span>100% Online-First Working Model • Worldwide Client Service</span>
              </div>
            </div>
          </div>

          {/* Service Pillars */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Our Capabilities
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/services#web-app" className="hover:text-white transition-colors">
                  Web & App Development
                </Link>
              </li>
              <li>
                <Link href="/services#ai-video" className="hover:text-white transition-colors">
                  AI Video & Spokesperson
                </Link>
              </li>
              <li>
                <Link href="/services#graphic-design" className="hover:text-white transition-colors">
                  Graphic & Print-Ready Design
                </Link>
              </li>
              <li>
                <Link href="/services#seo" className="hover:text-white transition-colors">
                  SEO & Local Visibility
                </Link>
              </li>
              <li>
                <Link href="/services#cv-career" className="hover:text-white transition-colors">
                  ATS CV & Career Services
                </Link>
              </li>
              <li>
                <Link href="/packages" className="text-brand-orange hover:underline font-medium inline-flex items-center gap-1">
                  <span>Explore Turnkey Packages</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Agency
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About BIGBEN
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Work & Portfolio
                </Link>
              </li>
              <li>
                <Link href="/packages" className="hover:text-white transition-colors">
                  Curated Packages
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Get a Quotation
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal & Compliance Links */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Governance & Policies
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy (UK GDPR)
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* High-Resolution Digital Print Disclaimer Box */}
        <div className="mt-12 p-4 rounded-xl bg-brand-surface/60 border border-brand-border text-xs text-slate-300 flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
          <p>
            <strong className="text-white">Print-Ready Digital Delivery Notice:</strong> BIGBEN Designs Limited
            supplies all graphic, menu, and collateral design work as high-resolution, print-ready digital files
            (300 DPI CMYK PDFs with bleed and crop marks). Physical printing, paper manufacturing, and delivery are
            not included and remain the client’s responsibility.
          </p>
        </div>

        {/* Corporate Statutory Details & Discrepancy Note */}
        <div className="mt-8 pt-8 border-t border-brand-border/60 text-xs text-slate-400 space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>BIGBEN Designs Limited</strong> is a company registered in England & Wales (Company No.{" "}
                <span className="text-white font-mono">13798421</span>). Incorporated on 13 December 2021.
              </span>
            </div>
            <div>
              &copy; {new Date().getFullYear()} BIGBEN Designs Limited. All rights reserved.
            </div>
          </div>

          {/* Registered Office with Discrepancy Flag */}
          <div className="text-[11px] text-slate-300 leading-relaxed bg-brand-navy/60 p-3 rounded-lg border border-brand-border/40">
            <span className="text-slate-300 font-medium">Registered Office (Companies House Record):</span> Flat 50,
            New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ.
            <span className="text-amber-400/90 ml-1">
              (Note for official client review: brief noted &ldquo;New Bell House, 4 Earl Haig Close, Hounslow, London, UK, TW4 7BZ&rdquo; — statutory filing includes Flat 50).
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

