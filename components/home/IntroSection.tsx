import Link from "next/link";
import { ArrowRight, Layers, Cpu, ShieldCheck, Sparkles } from "lucide-react";

const VALUE_HIGHLIGHTS = [
  {
    title: "Unified Creative & Engineering Partner",
    description:
      "Web development, AI video production, vector brand identity, SEO, and career transformation working together as one cohesive brand system.",
    icon: Layers,
    accent: "text-brand-azure bg-brand-royal/15 border-brand-azure/30",
  },
  {
    title: "100% Online Speed, Zero Agency Bloat",
    description:
      "Direct collaboration with senior specialists and transparent delivery timelines—without traditional Mayfair office overheads baked into your budget.",
    icon: Cpu,
    accent: "text-brand-orange bg-brand-orange/15 border-brand-orange/30",
  },
  {
    title: "Commercial Clarity & Full IP Ownership",
    description:
      "Sub-second Next.js builds, commercial-cleared 4K AI media, and press-ready 300 DPI CMYK digital files where you retain 100% ownership.",
    icon: ShieldCheck,
    accent: "text-brand-amber bg-brand-amber/15 border-brand-amber/30",
  },
];

export function IntroSection() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="py-20 md:py-24 bg-brand-navy border-y border-brand-border relative overflow-hidden"
    >
      <div className="absolute -top-24 left-0 w-[420px] h-[300px] bg-brand-royal/15 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 right-0 w-[420px] h-[300px] bg-brand-orange/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Who We Are & Value Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-azure border border-brand-azure/30">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span>Who We Are</span>
            </span>

            <h2
              id="intro-heading"
              className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white tracking-tight leading-[1.12]"
            >
              A British Digital Creative Studio Engineered for Modern Growth.
            </h2>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              <p>
                Incorporated in England &amp; Wales in December 2021 (Company No.{" "}
                <span className="text-white font-semibold">13798421</span>),{" "}
                <strong className="text-white">BIGBEN Designs Limited</strong> is a 100% online-first digital
                creative and software engineering agency serving ambitious businesses and professionals across the UK
                and internationally.
              </p>
              <p>
                We eliminate the friction of coordinating separate web developers, AI video producers, brand
                designers, and SEO consultants—delivering cohesive, conversion-ready digital assets under one
                accountable roof so your brand launches faster and commands immediate authority.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-royal hover:bg-brand-blue text-white text-sm font-bold transition-all shadow-lg"
              >
                <span>About Our Agency</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-surface hover:bg-brand-card border border-brand-border text-slate-200 hover:text-brand-orange text-sm font-semibold transition-colors"
              >
                <span>Request a Bespoke Quote</span>
              </Link>
            </div>
          </div>

          {/* Right: Structured Value Pillars */}
          <div className="lg:col-span-6 space-y-4">
            {VALUE_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 sm:p-6 rounded-2xl bg-brand-surface/90 border border-brand-border hover:border-brand-azure/40 transition-colors flex items-start gap-4 shadow-lg"
                >
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-base sm:text-lg font-bold text-white">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
