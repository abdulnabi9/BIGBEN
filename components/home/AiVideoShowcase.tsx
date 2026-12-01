import Link from "next/link";
import { Sparkles, Video, Languages, Smartphone, CheckCircle, ArrowRight } from "lucide-react";

export function AiVideoShowcase() {
  return (
    <section className="py-20 md:py-28 bg-brand-navy border-y border-brand-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div className="space-y-6">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen Video Production</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Cinematic AI Videos & Viral Vertical Content.
            </h2>

            <p className="text-slate-300 text-base leading-relaxed">
              Led by our creative production specialist Aisha, our AI video suite empowers businesses
              to generate studio-calibre promotional videos, lifelike synthetic spokespersons, and hook-driven
              Instagram Reels and TikToks in a fraction of traditional production schedules.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-brand-card text-brand-orange shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Hyper-Realistic AI Spokespersons</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Articulate avatars delivering your pitch with natural British voice synthesis and accurate lip sync.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-brand-card text-brand-orange shrink-0">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">9:16 Viral Reels & TikTok Content</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Fast-paced vertical videos engineered with kinetic subtitles, sound effects, and pattern interrupts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-brand-card text-brand-orange shrink-0">
                  <Languages className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">Multilingual Dubbing & Lip Sync</h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Speak directly to global audiences across 30+ languages without hiring overseas voice talent.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/services/ai-video-editing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-all shadow-[0_0_20px_rgba(255,101,31,0.35)]"
              >
                <span>Launch Creative Video Studio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?service=ai-video"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-brand-surface border border-brand-border text-slate-300 hover:text-white text-sm font-semibold transition-colors"
              >
                <span>Request AI Video Quote</span>
              </Link>
            </div>
          </div>

          {/* Right: Interactive Mockup Showcase */}
          <div className="relative">
            <div className="rounded-3xl bg-brand-surface border border-brand-border p-6 shadow-2xl space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-brand-border text-xs text-slate-400">
                <span className="font-semibold text-white">AI Production Pipeline Showcase</span>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-azure/15 text-brand-azure border border-brand-azure/30 font-mono text-[11px]">
                  Pipeline Active
                </span>
              </div>

              {/* Video Mockup Frame */}
              <div className="aspect-video rounded-2xl bg-slate-900 border border-brand-border relative overflow-hidden flex flex-col justify-end p-6">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                <div className="relative z-10 space-y-2">
                  <span className="px-2.5 py-1 rounded-md bg-brand-orange text-white text-[10px] font-bold uppercase tracking-wider">
                    AI Commercial Teaser
                  </span>
                  <h4 className="text-lg font-bold text-white">
                    Aurora Global &mdash; Keynote Showcase
                  </h4>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    Photorealistic AI presenter delivering keynote speech with natural British RP accent and synchronized typography.
                  </p>
                </div>
              </div>

              {/* Feature Chips */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-brand-card border border-brand-border space-y-1">
                  <div className="text-brand-orange font-bold text-sm">3–5 Days</div>
                  <div className="text-slate-400">Rapid video turnaround</div>
                </div>
                <div className="p-3 rounded-xl bg-brand-card border border-brand-border space-y-1">
                  <div className="text-white font-bold text-sm">Commercial IP</div>
                  <div className="text-slate-400">100% royalty-free clearance</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

