import { Metadata } from "next";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import { AlertCircle, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms and Conditions of Service",
  description:
    "Terms of Business for BIGBEN Designs Limited (Company No. 13798421). Details on digital delivery, print-ready digital files, intellectual property, and client engagement.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/terms",
  },
};

export default function TermsPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "Terms & Conditions", item: "https://bigbendesigns.co.uk/terms" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            Contractual Governance
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Terms &amp; Conditions of Service
          </h1>
          <p className="text-slate-400 text-sm">
            Last Updated: November 2026 • Governing law: England &amp; Wales.
          </p>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="p-4 rounded-2xl bg-brand-surface border border-brand-border text-xs text-slate-300 space-y-1 mb-8">
          <div className="flex items-center gap-2 text-white font-semibold">
            <AlertCircle className="w-4 h-4 text-brand-orange" />
            <span>Notice Regarding Legal Certification</span>
          </div>
          <p className="text-slate-400">
            These terms represent the operational standards of BIGBEN Designs Limited. Formal legal review by an authorized solicitor is recommended prior to commercial launch.
          </p>
        </div>

        <div className="space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. Corporate Identification</h2>
            <p>
              These Terms and Conditions govern the provision of digital creative, software engineering, AI video, and branding services by <strong>BIGBEN Designs Limited</strong> (Company Registration No. <code>13798421</code>), incorporated in England &amp; Wales on 13 December 2021.
            </p>
            <p>
              Registered Office: Flat 50, New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ. Official communication: <code>hello@bigbendesigns.co.uk</code>.
            </p>
          </section>

          <section className="space-y-3 p-5 rounded-2xl bg-brand-surface border border-brand-orange/40">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-brand-orange" />
              <span>2. Print-Ready Digital Delivery Notice (Crucial Term)</span>
            </h2>
            <p className="text-slate-200">
              BIGBEN Designs Limited operates as an exclusively digital creative and design studio.
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-300 text-sm">
              <li>
                All graphic design, brand kits, business cards, restaurant menus, takeaway menus, flyers, pamphlets, and exhibition banners are supplied exclusively as <strong>high-resolution, print-ready digital files</strong> (300 DPI CMYK vector PDFs, AI, EPS, or SVG).
              </li>
              <li>
                <strong>Physical printing, paper manufacturing, substrate sourcing, and physical parcel delivery are NOT included in our services or fees.</strong>
              </li>
              <li>
                The Client is solely responsible for arranging physical production with their chosen commercial print vendor. BIGBEN Designs Limited is not liable for errors in third-party printing execution where print-ready digital specifications have been fulfilled.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. Scope of Services &amp; Quotations</h2>
            <p>
              All projects commence with a scoped proposal generated through our quotation wizard or official email confirmation. Quotations remain valid for 30 calendar days from issuance. Project work commences upon mutual written agreement and payment of any agreed initial deposit milestone.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">4. Intellectual Property &amp; Ownership</h2>
            <p>
              Upon full and final payment of all agreed project fees, BIGBEN Designs Limited assigns all intellectual property rights in the bespoke design deliverables, vector artwork, written code, and customized video edits to the Client.
            </p>
            <p>
              Third-party components, open-source libraries (e.g. Next.js, React, Tailwind CSS), and licensed stock audio/video assets remain governed by their respective licenses. BIGBEN Designs Limited retains the customary right to showcase non-confidential deliverables in its agency portfolio and marketing channels unless a non-disclosure agreement (NDA) explicitly prohibits it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">5. Client Content &amp; Collaboration</h2>
            <p>
              The Client guarantees that all copy, imagery, trademarks, and documentation provided to BIGBEN Designs Limited for incorporation into websites, menus, or promotional videos are lawfully owned or properly licensed by the Client. The Client agrees to indemnify BIGBEN Designs Limited against any third-party intellectual property infringement claims arising from client-supplied materials.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">6. Warranties &amp; Performance Disclaimers</h2>
            <p>
              We engineer web applications following modern industry best practices (WCAG 2.2 AA accessibility standards, semantic SEO, sub-second PageSpeed optimization). However, we do not make unsupported guarantees regarding specific Google search engine rankings, sales volumes, or recruiter hiring decisions, as these depend on external market dynamics beyond any agency’s control.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">7. Applicable Law &amp; Jurisdiction</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of England &amp; Wales. Any disputes arising in connection with these Terms shall be subject to the exclusive jurisdiction of the English courts.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

