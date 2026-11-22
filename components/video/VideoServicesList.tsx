"use client";

import Link from "next/link";
import {
  Film,
  Video,
  Globe,
  Camera,
  Smartphone,
  Share2,
  PackageCheck,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Layers,
  Wand2,
} from "lucide-react";
import { BeforeAfterComparison } from "./BeforeAfterComparison";

interface VideoServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  ctaUrl: string;
  icon: typeof Film;
  previewImage: string;
  badge: string;
  reverseLayout?: boolean;
}

const VIDEO_SERVICES: VideoServiceItem[] = [
  {
    id: "ai-promo-videos",
    number: "01",
    title: "AI Promotional Videos",
    subtitle: "High-impact narrative brand commercials",
    description:
      "Transform your product features into cinematic visual stories. We direct AI-generated imagery, motion choreography, and sound design to build cinematic commercial spots that rival high-budget London production agencies.",
    deliverables: [
      "4K Ultra-HD master export (ProRes & MP4)",
      "Bespoke storyboard & cinematic scriptwriting",
      "Custom sound effects & royalty-free music score",
      "Full commercial broadcast licensing",
    ],
    ctaUrl: "/contact?service=ai-promo-video",
    icon: Film,
    previewImage: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
    badge: "Cinema Grade",
  },
  {
    id: "ai-spokesperson-videos",
    number: "02",
    title: "AI Spokesperson Videos",
    subtitle: "Photorealistic digital presenters without studio overhead",
    description:
      "Deliver executive corporate announcements, product demonstrations, and onboarding tutorials with lifelike digital avatars. Natural body language, expressive eye contact, and perfect lip synchronisation in any language.",
    deliverables: [
      "Bespoke or curated realistic presenter avatars",
      "Studio lighting and branded virtual backgrounds",
      "Natural voice synthesis with realistic pauses",
      "1080p and 4K vertical/horizontal aspect ratios",
    ],
    ctaUrl: "/contact?service=ai-spokesperson",
    icon: Video,
    previewImage: "/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg",
    badge: "Sub-Pixel Lip Sync",
    reverseLayout: true,
  },
  {
    id: "multilingual-ai-video",
    number: "03",
    title: "Multilingual AI Video Production",
    subtitle: "Scale your message globally with voice-matched dubbing",
    description:
      "Break international borders. We clone your spokesperson's authentic voice and translate dialogue across 28+ languages—accurately synchronising mouth movements to the newly translated audio.",
    deliverables: [
      "Voice-matched cloning across French, German, Spanish, Arabic & Mandarin",
      "AI lip-sync re-timing to translated phonemes",
      "Accurate localized subtitle burned-in & SRT files",
      "Cultural phrase nuance adaptation",
    ],
    ctaUrl: "/contact?service=ai-promo-video",
    icon: Globe,
    previewImage: "/assets/portfolio/branding/brand-kensington-mercantile.svg",
    badge: "28+ Languages",
  },
  {
    id: "instagram-reels",
    number: "04",
    title: "Instagram Reels Editing",
    subtitle: "Algorithm-optimised 9:16 short-form retention engines",
    description:
      "Attention spans are under 2 seconds. Our short-form editors craft punchy hooks, dynamic kinetic typography, sound effects, and seamless micro-cuts that push your Reels into the explore feed.",
    deliverables: [
      "High-energy hook pacing for instant retention",
      "Synchronised kinetic subtitles with animated emojis",
      "Sound design with trending audio integration",
      "Custom cover thumbnail graphics for grid aesthetics",
    ],
    ctaUrl: "/contact?service=reels-tiktok",
    icon: Camera,
    previewImage: "/assets/portfolio/social-media/reel-urban-athletics-poster.svg",
    badge: "9:16 Viral Retention",
    reverseLayout: true,
  },
  {
    id: "tiktok-video-editing",
    number: "05",
    title: "TikTok Video Editing",
    subtitle: "Native TikTok culture edits that convert viewers into buyers",
    description:
      "Avoid corporate-feeling ads that get skipped. We produce authentic, trend-aware TikTok edits featuring rapid B-roll cuts, UGC aesthetics, and strong call-to-action overlays.",
    deliverables: [
      "Platform-native visual pacing and transitions",
      "Bold on-screen problem/solution callouts",
      "Vertical safe-zone compliance (no button overlap)",
      "High-converting link-in-bio outro hooks",
    ],
    ctaUrl: "/contact?service=reels-tiktok",
    icon: Smartphone,
    previewImage: "/assets/portfolio/social-media/reel-urban-athletics-poster.svg",
    badge: "UGC & Trend Ready",
  },
  {
    id: "social-media-video-content",
    number: "06",
    title: "Social Media Video Content",
    subtitle: "Omnichannel monthly video asset batches",
    description:
      "Feed your brand's YouTube Shorts, LinkedIn, Facebook, and Twitter presence with a consistent stream of professionally graded video content.",
    deliverables: [
      "Multi-aspect ratio cuts (16:9, 1:1, 4:5, and 9:16)",
      "LinkedIn executive thought-leadership formatting",
      "Consistent brand colors, lower-thirds, and typography",
      "Optimised batch delivery for monthly scheduling",
    ],
    ctaUrl: "/contact?service=social-management",
    icon: Share2,
    previewImage: "/assets/portfolio/websites/web-lumina-cloud.svg",
    badge: "Omnichannel Suite",
    reverseLayout: true,
  },
  {
    id: "product-menu-video-editing",
    number: "07",
    title: "Product and Menu Video Editing",
    subtitle: "Mouth-watering culinary visuals & e-commerce showcase reels",
    description:
      "Elevate your restaurant menu items or retail products with dynamic steam passes, macro ingredient zooms, 3D rotating angles, and digital QR promotional overlays.",
    deliverables: [
      "Colour-graded culinary closeups (appetite stimulation)",
      "E-commerce product highlight reels for Shopify/Amazon",
      "Dynamic price and ingredients graphic callouts",
      "Looping video displays for in-store digital screens",
    ],
    ctaUrl: "/contact?service=restaurant-menu-design",
    icon: PackageCheck,
    previewImage: "/assets/portfolio/menus/menu-solstice-bistro.svg",
    badge: "E-Commerce & Hospitality",
  },
  {
    id: "photoshop-product-retouching",
    number: "08",
    title: "Photoshop Product Retouching",
    subtitle: "Pixel-perfect commercial finishing, reflection removal & grading",
    description:
      "From raw camera files to high-end luxury editorial standards. We clean blemishes, remove unwanted glare, reconstruct lighting, cut out flawless alpha transparency, and craft studio-grade shadows.",
    deliverables: [
      "Precision clipping paths & transparent PNG masters",
      "Advanced dust, scratch, and reflection eradication",
      "High-end frequency separation and colour harmonization",
      "Print-ready 300 DPI CMYK and Web-optimised RGB exports",
    ],
    ctaUrl: "/contact?service=graphic-design",
    icon: Wand2,
    previewImage: "/assets/portfolio/graphic-design/graphic-velocity-brochure.svg",
    badge: "Pixel-Perfect Retouch",
    reverseLayout: true,
  },
];

export function VideoServicesList() {
  return (
    <section id="video-services" className="py-24 bg-brand-black text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-primary/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold uppercase tracking-wider text-brand-orange mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Eight Core Production Pillars</span>
          </div>
          <h2 className="fluid-section-heading font-extrabold text-white tracking-tight">
            Engineered for <span className="font-serif italic font-normal text-blue-300">visual dominance.</span>
          </h2>
          <p className="text-slate-400 mt-4 text-base sm:text-lg">
            Explore our specialized video production workflows. Each service combines human creative direction with bleeding-edge AI models to deliver unforgettable brand assets.
          </p>
        </div>

        {/* 8 Visually Distinct Service Sections */}
        <div className="space-y-24">
          {VIDEO_SERVICES.map((service) => (
            <div
              key={service.id}
              className={`flex flex-col ${
                service.reverseLayout ? "lg:flex-row-reverse" : "lg:flex-row"
              } items-center gap-10 lg:gap-16 pt-10 border-t border-white/10`}
            >
              {/* Media Preview Column */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-brand-navy shadow-2xl group">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={service.previewImage}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 text-xs font-semibold text-brand-orange flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3" />
                      <span>{service.badge}</span>
                    </div>

                    {/* Watermark Number */}
                    <div className="absolute bottom-4 right-4 text-5xl font-extrabold text-white/15 font-mono">
                      {service.number}
                    </div>
                  </div>
                </div>
              </div>

              {/* Text & Deliverables Column */}
              <div className="w-full lg:w-1/2 flex flex-col items-start">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-brand-orange uppercase tracking-wider mb-2">
                  <service.icon className="w-4 h-4" />
                  <span>Service {service.number}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
                  {service.title}
                </h3>

                <p className="font-serif italic text-base sm:text-lg text-blue-200/90 mb-4">
                  &ldquo;{service.subtitle}&rdquo;
                </p>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Deliverables Checklist */}
                <div className="w-full p-5 rounded-xl bg-white/[0.03] border border-white/10 mb-8">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-3">
                    What You Receive:
                  </span>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {service.deliverables.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Link
                  href={service.ctaUrl}
                  className="px-6 py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-all duration-300 flex items-center gap-2 group shadow-[0_0_20px_rgba(255,101,31,0.3)]"
                >
                  <span>Book {service.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Dedicated Interactive Before/After Visual Comparison */}
        <div className="mt-28">
          <BeforeAfterComparison
            beforeImage="/assets/portfolio/graphic-design/graphic-velocity-brochure.svg"
            afterImage="/assets/portfolio/ai-videos/ai-aurora-spokesperson-poster.svg"
            beforeLabel="Raw Footage / Flat Log"
            afterLabel="BIGBEN 4K Color Grade & Retouch"
            title="Commercial Colour Grading & AI Retouching Showcase"
            subtitle="Slide interactively to inspect dynamic range recovery, skin tone perfection, and filmic colour grading applied by our London creative suite."
          />
        </div>
      </div>
    </section>
  );
}
