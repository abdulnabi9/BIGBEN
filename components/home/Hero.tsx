"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { ArrowRight, ShieldCheck, Zap, Layers, Globe, Film } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 overflow-hidden bg-brand-black">
      {/* Official Brand Palette Ambient Lighting & Grain */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[440px] bg-brand-royal/25 blur-[140px] rounded-full pointer-events-none animate-pulse-glow" />
      <div className="absolute top-1/3 right-1/4 w-[480px] h-[360px] bg-brand-azure/15 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-8 right-10 w-[420px] h-[340px] bg-brand-orange/15 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-brand-navy/90 border border-brand-border text-xs font-medium text-slate-300 mb-8 backdrop-blur-md shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-brand-azure inline-block animate-pulse" />
          <span>UK Registered Agency #13798421</span>
          <span className="text-slate-600">•</span>
          <span className="text-brand-orange font-semibold">100% Online Delivery</span>
        </motion.div>

        {/* Top-Front Official Logo + Main Tagline Lockup */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="max-w-5xl mx-auto mb-10 rounded-3xl bg-brand-navy/85 border border-brand-border p-5 sm:p-7 md:p-8 backdrop-blur-xl shadow-2xl"
        >
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 text-center md:text-left">
            <div className="shrink-0">
              <BrandLogo size="lg" asLink={false} priority />
            </div>

            <div
              className="hidden md:block w-1 self-stretch rounded-full bg-gradient-to-b from-brand-azure via-brand-orange to-brand-red shrink-0"
              aria-hidden="true"
            />
            <div
              className="md:hidden h-1 w-24 rounded-full bg-gradient-to-r from-brand-azure via-brand-orange to-brand-red"
              aria-hidden="true"
            />

            <div className="space-y-2 max-w-xl">
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-bold text-brand-amber">
                <span className="w-2 h-2 rounded-full bg-brand-red inline-block" />
                BIGBEN Designs Limited
              </span>
              <p className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug tracking-tight">
                &ldquo;Design &amp; AI-Powered Digital Solutions That Make Your Brand Impossible to Ignore.&rdquo;
              </p>
            </div>
          </div>
        </motion.div>

        {/* Primary Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="fluid-hero-headline font-extrabold text-white tracking-tight max-w-5xl mx-auto"
        >
          Your Digital Vision. <br className="hidden sm:inline" />
          <span className="font-serif italic font-normal bg-gradient-to-r from-brand-azure via-white to-brand-amber bg-clip-text text-transparent">
            Our Creative Expertise.
          </span>
        </motion.h1>

        {/* Supporting Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
        >
          From high-performance Next.js websites and web applications to AI-powered video content, vector branding,
          and digital growth — everything your business needs, delivered online with British precision.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white bg-brand-orange hover:bg-brand-orangeHover transition-all shadow-[0_0_25px_rgba(255,101,31,0.35)] hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            href="/services/ai-video-editing"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white glass-panel hover:bg-brand-royal/25 transition-all border border-brand-azure/40 group"
          >
            <Film className="w-4 h-4 text-brand-orange" />
            <span>Explore AI Video Studio</span>
          </Link>
          <Link
            href="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-medium text-slate-200 hover:text-white glass-panel hover:bg-white/10 transition-all"
          >
            <span>View Portfolio</span>
          </Link>
        </motion.div>

        {/* Trust & Capability Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 pt-10 border-t border-white/10 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-left"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <Globe className="w-4 h-4 text-brand-azure" />
              <span>100% Online</span>
            </div>
            <p className="text-xs text-slate-400">Serving clients across the UK and internationally.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <Zap className="w-4 h-4 text-brand-orange" />
              <span>Modern Stack</span>
            </div>
            <p className="text-xs text-slate-400">Next.js 15, Motion, TypeScript &amp; Tailwind CSS.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <Layers className="w-4 h-4 text-brand-amber" />
              <span>Print-Ready</span>
            </div>
            <p className="text-xs text-slate-400">300 DPI CMYK digital vector files supplied.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <ShieldCheck className="w-4 h-4 text-brand-azure" />
              <span>A-Rated Sponsor</span>
            </div>
            <p className="text-xs text-slate-400">UK Home Office Skilled Worker sponsor licence.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
