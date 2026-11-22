import Link from "next/link";
import { SERVICE_CATEGORIES } from "@/data/services";
import { Globe, Video, Palette, Search, Award, ArrowRight, Check } from "lucide-react";

const ICON_MAP: Record<string, any> = {
  "web-app": Globe,
  "ai-video": Video,
  "graphic-design": Palette,
  seo: Search,
  "cv-career": Award,
};

export function ServicePillars() {
  return (
    <section className="py-20 md:py-28 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            Integrated Agency Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Five Strategic Pillars. <br />
            One Unified Creative Partner.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Eliminate the friction of juggling separate web developers, video editors, designers, and SEO consultants.
            BIGBEN integrates your complete digital footprint under one roof.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICE_CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.slug] || Globe;
            return (
              <div
                key={cat.id}
                className="rounded-3xl bg-brand-surface border border-brand-border p-8 hover:border-slate-700 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 shadow-xl"
              >
                <div className="space-y-5">
                  <div className="w-14 h-14 rounded-2xl bg-brand-card border border-brand-border flex items-center justify-center text-brand-orange group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {cat.badge}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1 group-hover:text-brand-orange transition-colors">
                      {cat.title}
                    </h3>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {cat.summary}
                  </p>

                  <div className="pt-2 border-t border-brand-border/60 space-y-2">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Core Offerings
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {cat.services.slice(0, 4).map((s) => (
                        <li key={s.id} className="flex items-center gap-2">
                          <Check className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                          <span>{s.title}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-brand-border/60">
                  <Link
                    href={`/services#${cat.anchor}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-brand-orange transition-colors"
                  >
                    <span>Explore {cat.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}

          {/* Turnkey Packages Highlight Card */}
          <div className="rounded-3xl bg-gradient-to-br from-brand-card via-brand-surface to-brand-navy border border-brand-orange/40 p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-2xl pointer-events-none" />

            <div className="space-y-5 relative z-10">
              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-orange text-white">
                Turnkey Solutions
              </span>

              <h3 className="text-2xl font-extrabold text-white">
                Curated Agency Packages
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                Looking for a structured launch? Explore our 4 bespoke bundles engineered for new startups,
                restaurant menus, monthly viral video growth, and executive career makeovers.
              </p>

              <ul className="space-y-2 text-xs text-slate-200">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  <span>Startup Digital Brand Pack</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  <span>Restaurant Digital Menu & Social Pack</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  <span>Monthly AI Video & Social Pack</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                  <span>Career Boost CV Pack</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 mt-6 relative z-10">
              <Link
                href="/packages"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm transition-all shadow-lg"
              >
                <span>View All Packages</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

