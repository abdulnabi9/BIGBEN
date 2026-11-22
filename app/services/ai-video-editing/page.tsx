import type { Metadata } from "next";
import { CinematicHero } from "@/components/video/CinematicHero";
import { TimelineEditorShowcase } from "@/components/video/TimelineEditorShowcase";
import { VideoServicesList } from "@/components/video/VideoServicesList";
import { BreadcrumbsJsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "AI Video Editing & Creative Video Production Studio",
  description:
    "Award-winning AI promotional video production, photorealistic spokesperson avatars, multilingual video dubbing, and viral Instagram Reels/TikTok editing.",
  alternates: {
    canonical: "https://bigbendesigns.co.uk/services/ai-video-editing",
  },
  openGraph: {
    title: "AI Video Editing & Creative Studio | BIGBEN Designs Limited",
    description:
      "Turn ideas into visual experiences. AI-powered promotional videos, creative editing, and social content designed to make your business stand out.",
    url: "https://bigbendesigns.co.uk/services/ai-video-editing",
    images: [
      {
        url: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
        width: 1200,
        height: 630,
        alt: "BIGBEN Creative Video Studio",
      },
    ],
  },
};

export default function AiVideoEditingPage() {
  return (
    <main id="main-content" className="min-h-screen bg-brand-black text-white">
      <BreadcrumbsJsonLd
        items={[
          { name: "Home", item: "https://bigbendesigns.co.uk" },
          { name: "Services", item: "https://bigbendesigns.co.uk/services" },
          {
            name: "AI Video Editing",
            item: "https://bigbendesigns.co.uk/services/ai-video-editing",
          },
        ]}
      />

      {/* 1. Dark Cinematic Hero Section */}
      <CinematicHero />

      {/* 2. Glaze-Inspired Interactive Timeline Showcase */}
      <TimelineEditorShowcase />

      {/* 3. 8 Distinct Video Service Content Sections */}
      <VideoServicesList />

      {/* 4. Final Conversion Call to Action */}
      <section className="py-24 bg-gradient-to-b from-brand-black to-brand-navy border-t border-white/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow opacity-30 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-brand-orange mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ready for Production</span>
          </div>

          <h2 className="fluid-section-heading font-extrabold text-white tracking-tight">
            Ready to bring your{" "}
            <span className="font-serif italic font-normal text-blue-300">
              video vision to life?
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mt-4 mb-8">
            Tell us about your brand story, target platforms, and visual requirements. We provide a full creative proposal and itemised quote within 24 hours.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?service=ai-promo-video"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-base transition-all shadow-[0_0_25px_rgba(255,101,31,0.4)] flex items-center justify-center gap-2 group"
            >
              <span>Get Your Video Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/packages"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel hover:bg-white/10 text-white font-medium text-base transition-all flex items-center justify-center gap-2"
            >
              <span>View Video Packages</span>
            </Link>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Full Commercial IP Handover</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-primary" />
              <span>Direct Support: hello@bigbendesigns.co.uk</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
