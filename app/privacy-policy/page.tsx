import { Metadata } from "next";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import { ShieldCheck, AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy | UK GDPR Compliance",
  description:
    "Privacy Policy for BIGBEN Designs Limited (Company No. 13798421). Details on UK GDPR compliance, data processing, customer inquiry protection, and user rights.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "Privacy Policy", item: "https://bigbendesigns.co.uk/privacy-policy" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            Legal &amp; Data Protection
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-slate-400 text-sm">
            Last Updated: November 2026 • Prepared in compliance with UK GDPR and the Data Protection Act 2018.
          </p>
        </div>

        {/* Legal Discrepancy & Verification Notice */}
        <div className="p-4 rounded-2xl bg-brand-surface border border-brand-border text-xs text-slate-300 space-y-1 mb-8">
          <div className="flex items-center gap-2 text-white font-semibold">
            <AlertCircle className="w-4 h-4 text-brand-orange" />
            <span>Statutory Notice for Client Legal Review</span>
          </div>
          <p className="text-slate-400">
            This document sets out the data processing standards of BIGBEN Designs Limited. Please review and confirm the registered office address wording prior to final DNS cutover.
          </p>
        </div>

        <div className="space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. Data Controller Information</h2>
            <p>
              The data controller responsible for personal information collected through this website (<code>https://bigbendesigns.co.uk</code>) is:
            </p>
            <div className="p-4 rounded-xl bg-brand-surface border border-brand-border text-xs font-mono text-slate-300 space-y-1">
              <div><strong>Company Name:</strong> BIGBEN Designs Limited</div>
              <div><strong>Company Registration Number:</strong> 13798421 (Registered in England &amp; Wales)</div>
              <div><strong>Incorporation Date:</strong> 13 December 2021</div>
              <div><strong>Statutory Registered Office:</strong> Flat 50, New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ</div>
              <div><strong>Designated Contact Email:</strong> hello@bigbendesigns.co.uk</div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">2. What Data We Collect &amp; Why</h2>
            <p>
              We only collect information necessary to prepare quotations, communicate with prospective and current clients, and deliver our digital agency services. This includes:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300 text-sm">
              <li><strong>Contact Information:</strong> Full name, business email address, telephone number, business or brand name, and country of residence submitted via our quotation wizard.</li>
              <li><strong>Project Specifications:</strong> Descriptions of digital vision, target timelines, estimated budgets, and selected service categories.</li>
              <li><strong>CV and Career Data:</strong> Career histories, target job titles, and executive headshots submitted exclusively for CV formatting, ATS optimization, and LinkedIn profile preparation.</li>
              <li><strong>Technical Logs:</strong> IP address, browser type, and anonymous aggregate telemetry required to secure our API endpoints and prevent spam abuse.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. Lawful Basis for Processing</h2>
            <p>
              Under UK GDPR Article 6, our lawful bases for collecting and processing your personal data comprise:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300 text-sm">
              <li><strong>Contractual Necessity / Steps Prior to Contract:</strong> Processing quotation requests, project scopes, and issuing invoices.</li>
              <li><strong>Legitimate Interests:</strong> Operating a secure digital web infrastructure, preventing fraudulent bot submissions, and communicating with business prospects.</li>
              <li><strong>Consent:</strong> Where you explicitly check the optional box to receive occasional agency insights and newsletters. Consent may be revoked at any time.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">4. Data Storage &amp; Retention</h2>
            <p>
              Inquiry submissions are delivered securely via encrypted transactional channels (Resend / TLS) to our designated business inbox. We retain quotation inquiries for no longer than 24 months unless an ongoing commercial engagement ensues, after which commercial accounting records are retained for statutory UK HMRC compliance (6 years).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. Third-Party Processors</h2>
            <p>
              We do not sell, rent, or trade your personal information. We partner exclusively with vetted infrastructure providers adhering to UK/EEA adequacy standards:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300 text-sm">
              <li><strong>Hosting &amp; Compute:</strong> Vercel Inc. (Edge network and HTTPS delivery).</li>
              <li><strong>Transactional Email:</strong> Resend Inc. (Encrypted quotation dispatch).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">6. Your Rights Under UK GDPR</h2>
            <p>
              You have the right to request access to, rectification of, or erasure of your personal data held by BIGBEN Designs Limited. You also maintain the right to object to processing, request data portability, and lodge a complaint with the UK Information Commissioner’s Office (ICO) at <code>ico.org.uk</code>.
            </p>
            <p>
              To exercise any of these rights, contact our Data Representative at <a href="mailto:hello@bigbendesigns.co.uk" className="text-brand-orange hover:underline font-medium">hello@bigbendesigns.co.uk</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

