"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, ShieldCheck, Zap, Layers, Globe, Film, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-24 md:pt-44 md:pb-32 overflow-hidden bg-brand-black">
      {/* Background radial accent glow & grain */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-brand-primary/20 blur-[140px] rounded-full pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[350px] bg-brand-orange/15 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-grain opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Status Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-slate-300 mb-8 backdrop-blur-md shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse" />
          <span>UK Registered Agency #13798421</span>
          <span className="text-slate-600">•</span>
          <span className="text-brand-orange font-semibold">100% Online Delivery</span>
        </motion.div>

        {/* Primary Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="fluid-hero-headline font-extrabold text-white tracking-tight max-w-5xl mx-auto"
        >
          Your Digital Vision. <br className="hidden sm:inline" />
          <span className="font-serif italic font-normal text-blue-200">
            Our Creative Expertise.
          </span>
        </motion.h1>

        {/* Supporting Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 text-base sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed"
        >
          From high-performance Next.js websites and web applications to AI-powered content, vector branding,
          and digital growth — everything your business needs, delivered online with British precision.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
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
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white glass-panel hover:bg-white/10 transition-all border border-brand-primary/40 group"
          >
            <Film className="w-4 h-4 text-brand-orange" />
            <span>Explore AI Video Studio</span>
          </Link>
          <Link
            href="/portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-medium text-slate-300 hover:text-white glass-panel hover:bg-white/10 transition-all"
          >
            <span>View Portfolio</span>
          </Link>
        </motion.div>

        {/* Trust & Capability Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-16 pt-10 border-t border-white/10 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-left"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <Globe className="w-4 h-4 text-brand-orange" />
              <span>100% Online</span>
            </div>
            <p className="text-xs text-slate-400">Serving clients across the UK and internationally.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <Zap className="w-4 h-4 text-brand-orange" />
              <span>Modern Stack</span>
            </div>
            <p className="text-xs text-slate-400">Next.js 15, Motion, TypeScript & Tailwind CSS.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <Layers className="w-4 h-4 text-brand-orange" />
              <span>Print-Ready</span>
            </div>
            <p className="text-xs text-slate-400">300 DPI CMYK digital vector files supplied.</p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold text-base sm:text-lg">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>A-Rated Sponsor</span>
            </div>
            <p className="text-xs text-slate-400">UK Home Office Skilled Worker sponsor licence.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
