"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Menu, X, ArrowRight, Sparkles, Film } from "lucide-react";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/services/ai-video-editing", label: "AI Video Studio", isSpecial: true },
  { href: "/packages", label: "Packages" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile drawer on route navigation
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-black/90 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav aria-label="Main Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-all relative py-1 flex items-center gap-1.5 ${
                    isActive ? "text-white font-bold" : "text-slate-300 hover:text-white"
                  } ${link.isSpecial ? "px-3 py-1 rounded-full bg-brand-primary/15 border border-brand-primary/30 text-blue-200 hover:bg-brand-primary/25" : ""}`}
                >
                  {link.isSpecial && <Film className="w-3.5 h-3.5 text-brand-orange" />}
                  <span>{link.label}</span>
                  {link.isSpecial && (
                    <span className="text-[9px] uppercase tracking-wider font-extrabold px-1.5 py-0.2 bg-brand-orange text-white rounded">
                      Hot
                    </span>
                  )}
                  {isActive && !link.isSpecial && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-orange rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white text-xs sm:text-sm font-bold transition-all shadow-[0_0_20px_rgba(255,101,31,0.3)] flex items-center gap-2 group"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/contact"
              className="px-3.5 py-2 min-h-[44px] flex items-center justify-center rounded-lg bg-brand-orange text-white text-xs font-bold sm:hidden"
            >
              Quote
            </Link>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange"
              aria-expanded={isOpen}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[65px] bg-brand-black/95 backdrop-blur-xl border-b border-white/10 px-6 py-6 shadow-2xl transition-all">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-base font-semibold py-2 px-3 rounded-xl transition-colors flex items-center justify-between ${
                    isActive
                      ? "bg-brand-orange text-white"
                      : "text-slate-200 hover:bg-white/5"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {link.isSpecial && <Film className="w-4 h-4 text-brand-orange" />}
                    <span>{link.label}</span>
                  </span>
                  {link.isSpecial && (
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-brand-orange text-white rounded-full">
                      Studio
                    </span>
                  )}
                </Link>
              );
            })}

            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <Link
                href="/contact"
                className="w-full py-3.5 rounded-xl bg-brand-orange hover:bg-brand-orangeHover text-white font-bold text-sm text-center shadow-lg transition-colors flex items-center justify-center gap-2"
              >
                <span>Launch Quotation Wizard</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <p className="text-center text-xs text-slate-400">
                BIGBEN Designs Limited • Registered in England No. 13798421
              </p>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
