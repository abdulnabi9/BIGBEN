import { Metadata } from "next";
import { QuotationWizard } from "@/components/forms/QuotationWizard";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import { Mail, ShieldCheck, Clock, MapPin, AlertCircle, HelpCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Get an Instant Quotation | Contact Our Creative Team",
  description:
    "Request a bespoke quotation for websites, web applications, AI video generation, print-ready graphic design, restaurant QR menus, or ATS CVs from BIGBEN Designs Limited.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/contact",
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "Contact & Quotation", item: "https://bigbendesigns.co.uk/contact" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Context & Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
                Start Your Project
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                Request a Scoped Quotation.
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Complete our interactive 4-step brief. Our technical architect and creative leads will assess your requirements and deliver a comprehensive proposal within 24 business hours.
              </p>
            </div>

            {/* Direct Channel Box */}
            <div className="p-6 rounded-3xl bg-brand-surface border border-brand-border space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Official Business Email
              </h2>
              <a
                href="mailto:hello@bigbendesigns.co.uk"
                className="inline-flex items-center gap-2.5 text-sm sm:text-base md:text-lg font-bold text-white hover:text-brand-orange transition-colors max-w-full overflow-hidden"
              >
                <div className="p-2.5 rounded-xl bg-brand-card text-brand-orange border border-brand-border shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="truncate">hello@bigbendesigns.co.uk</span>
              </a>

              <div className="pt-3 border-t border-brand-border/60 space-y-2 text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-orange" />
                  <span>Standard Response Time: &lt; 24 Business Hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>100% Confidential Briefing &amp; NDA available on request</span>
                </div>
              </div>
            </div>

            {/* Channel Status Clarification Notice (No invented phone or WhatsApp) */}
            <div className="p-5 rounded-2xl bg-brand-card/70 border border-brand-border text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-white">
                <AlertCircle className="w-4 h-4 text-brand-orange" />
                <span>Telephone &amp; Social Channels</span>
              </div>
              <p className="text-slate-400 leading-relaxed">
                Direct business telephone lines, WhatsApp concierge, and verified social media channels are being finalized alongside our domain launch. For promptest routing, please use the quotation wizard or email <span className="text-slate-200">hello@bigbendesigns.co.uk</span>.
              </p>
            </div>

            {/* Registered Office Details */}
            <div className="p-6 rounded-3xl bg-brand-surface border border-brand-border space-y-3 text-xs text-slate-400">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <MapPin className="w-4 h-4 text-brand-orange" />
                <span>Corporate Registered Office</span>
              </div>
              <p className="text-slate-300">
                Flat 50, New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ
              </p>
              <div className="text-[11px] text-slate-400">
                Registered in England &amp; Wales • Company No. 13798421
              </div>
            </div>
          </div>

          {/* Right Column: Multi-Step Quotation Wizard */}
          <div className="lg:col-span-7">
            <QuotationWizard />
          </div>
        </div>
      </div>
    </div>
  );
}

