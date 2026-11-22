import { Compass, Sparkles, Code2, Rocket } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Discovery & Digital Scope",
    description:
      "We unpack your business objectives, target audience, brand aesthetic, and commercial priorities via our structured quotation engine.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Creative Concept & Polish",
    description:
      "Our design team creates bespoke prototypes, vector brand assets, AI video scripts, or menu architectures tailored to your requirements.",
    icon: Sparkles,
  },
  {
    step: "03",
    title: "Precision Engineering",
    description:
      "We code sub-second Next.js web applications, render 4K AI video masters, or calibrate 300 DPI CMYK press-ready PDFs with 3mm bleed.",
    icon: Code2,
  },
  {
    step: "04",
    title: "Quality Review & Launch",
    description:
      "Rigorous cross-device testing, SEO checks, and client feedback rounds culminate in seamless production deployment and complete asset handover.",
    icon: Rocket,
  },
];

export function ProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-surface text-brand-orange border border-brand-border">
            Seamless Workflow
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            How We Deliver Excellence.
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Our 100% online agency model eliminates bureaucracy. You receive transparent milestones, direct communication, and rapid execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="rounded-3xl bg-brand-surface border border-brand-border p-6 relative flex flex-col justify-between hover:border-slate-700 transition-all duration-300 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-2xl font-black text-brand-orange/60 font-mono">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-brand-card flex items-center justify-center text-brand-orange border border-brand-border">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

