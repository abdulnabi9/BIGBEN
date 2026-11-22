import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Zap, Layers, Globe } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-hero-gradient">
      {/* Background radial accent glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-brand-primary/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Status Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-surface/90 border border-brand-border text-xs font-medium text-slate-300 mb-8 backdrop-blur-md shadow-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
          <span>UK Registered Agency #13798421</span>
          <span className="text-slate-600">•</span>
          <span className="text-brand-orange font-semibold">100% Online Delivery</span>
        </div>

        {/* Primary Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.08] max-w-5xl mx-auto">
          Your Digital Vision. <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-white via-slate-200 to-brand-orange bg-clip-text text-transparent">
            Our Creative Expertise.
          </span>
        </h1>

        {/* Supporting Message */}
        <p className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed">
          From high-performance websites and web applications to AI-powered content, vector branding,
          and digital growth — everything your business needs, delivered online with British precision.
        </p>

        {/* Action CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-bold text-white bg-brand-orange hover:bg-brand-orangeHover transition-all shadow-xl shadow-brand-orange/25 hover:shadow-brand-orange/40 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-slate-200 bg-brand-surface hover:bg-brand-card border border-brand-border hover:border-slate-700 transition-all hover:text-white"
          >
            <span>Explore Our Work</span>
          </Link>
        </div>

        {/* Trust & Capability Metrics */}
        <div className="mt-16 pt-10 border-t border-brand-border/60 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <Globe className="w-4 h-4 text-brand-orange" />
              <span>100% Online</span>
            </div>
            <p className="text-xs text-slate-400">Serving clients across the UK and internationally.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Est. Dec 2021</span>
            </div>
            <p className="text-xs text-slate-400">Incorporated British private limited company.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <Zap className="w-4 h-4 text-brand-primary" />
              <span>Next.js Speed</span>
            </div>
            <p className="text-xs text-slate-400">Sub-second load times & WCAG 2.2 AA accessibility.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI Video Suite</span>
            </div>
            <p className="text-xs text-slate-400">Avatars, Reels, TikTok & multilingual generation.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
