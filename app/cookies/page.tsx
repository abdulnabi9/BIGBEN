import { Metadata } from "next";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import { Cookie, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Cookie Policy | Transparency & Privacy",
  description:
    "Cookie Policy for BIGBEN Designs Limited. Details on essential cookies, preference storage, and our privacy-first browsing approach.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/cookies",
  },
};

export default function CookiesPage() {
  const breadcrumbs = [
    { name: "Home", item: "https://bigbendesigns.co.uk" },
    { name: "Cookie Policy", item: "https://bigbendesigns.co.uk/cookies" },
  ];

  return (
    <div className="pt-32 pb-24 bg-brand-dark">
      <BreadcrumbsJsonLd items={breadcrumbs} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-4 mb-12">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            Privacy Preferences
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Cookie Policy
          </h1>
          <p className="text-slate-400 text-sm">
            Last Updated: November 2026 • BIGBEN Designs Limited (Co. No. 13798421).
          </p>
        </div>

        <div className="space-y-8 text-slate-300 text-sm sm:text-base leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">1. What Are Cookies?</h2>
            <p>
              Cookies are small text files placed on your computer or mobile device when you visit our website. They help the site remember your preferences and ensure security and smooth multi-step form navigation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">2. How We Use Cookies &amp; LocalStorage</h2>
            <p>
              BIGBEN Designs Limited maintains a strict privacy-first policy. We do NOT deploy invasive cross-site tracking cookies, behavioral ad-retargeting pixels, or data brokers.
            </p>
            <div className="p-4 rounded-xl bg-brand-surface border border-brand-border space-y-3 text-xs sm:text-sm">
              <div>
                <strong className="text-white">Strictly Necessary Cookies &amp; Local Storage:</strong>
                <ul className="list-disc pl-5 mt-1 text-slate-400 space-y-1">
                  <li><code>bigben_cookie_consent</code>: Stores your cookie consent selection (e.g. &apos;all&apos; or &apos;necessary&apos;) so the consent banner is not shown on every page visit.</li>
                  <li>Session Security: Minimal transient tokens required by Vercel edge infrastructure for DDoS and bot mitigation.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-white">3. Managing Your Cookie Preferences</h2>
            <p>
              You can modify or clear your cookie preferences at any time by clearing your browser cache and cookies, or by adjusting your browser settings to decline all or select cookies.
            </p>
            <p>
              If you have any questions regarding our cookie practices, please contact us at <a href="mailto:hello@bigbendesigns.co.uk" className="text-brand-orange hover:underline font-medium">hello@bigbendesigns.co.uk</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

