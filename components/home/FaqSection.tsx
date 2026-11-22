"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQS = [
  {
    q: "How does BIGBEN Designs operate as a 100% online agency?",
    a: "We collaborate with clients across the UK and globally using modern digital infrastructure. Briefs are scoped through our multi-step quotation wizard, communication happens via scheduled calls and direct email, and assets are shared via private staging links and cloud repositories. This eliminates hefty London agency overheads, allowing us to pass significant cost and speed efficiencies directly to you.",
  },
  {
    q: "Is BIGBEN Designs Limited an official registered UK company?",
    a: "Yes. BIGBEN Designs Limited is an active private limited company incorporated in England & Wales on 13 December 2021 (Companies House Registration No. 13798421). Our registered office is located at Flat 50, New Bell House, 4 Earl Haig Close, Hounslow, England, TW4 7BZ.",
  },
  {
    q: "Do your graphic design and restaurant menu services include physical printing?",
    a: "No. BIGBEN Designs Limited supplies all graphic design, restaurant menus, flyers, and business cards as high-resolution, print-ready digital files (300 DPI CMYK PDFs with 3mm bleed and trim marks). Physical paper printing, manufacturing, and parcel delivery are not included. You can upload our files directly to any UK or international commercial printer (e.g. Solopress, Moo, or local print shops).",
  },
  {
    q: "How do your QR digital menus work for restaurants?",
    a: "Our QR digital menus are lightweight, instant mobile web applications that load immediately in any smartphone browser when guests scan your table QR code. No app installation is required. You can update menu items, prices, dietary badges, and specials in real time without paying to reprint paper menus.",
  },
  {
    q: "How fast is your turnaround time for projects?",
    a: "Turnaround depends on project scope: CV and career packages are typically delivered within 3–5 business days. Brand identity kits and AI video packages take 5–10 business days. Custom Next.js business websites and e-commerce platforms typically launch within 2–4 weeks from brief approval.",
  },
  {
    q: "How do I get an exact quotation for my project?",
    a: "Use our interactive Get a Quote generator. You can select your required services, outline your business goals, and choose your budget and timeline. When you click 'Get Started' from any service or package card, those services are preselected automatically for you.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-20 md:py-28 bg-brand-surface/60 border-t border-brand-border">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-14">
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-card text-brand-orange border border-brand-border">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-sm sm:text-base">
            Everything you need to know about partnering with BIGBEN Designs Limited.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-brand-surface border border-brand-border overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-white">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-brand-orange shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-brand-border/40 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

