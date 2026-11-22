"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("bigben_cookie_consent");
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("bigben_cookie_consent", "all");
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem("bigben_cookie_consent", "necessary");
    setShow(false);
  };

  if (!show) return null;

  return (
    <aside
      aria-label="Cookie consent banner"
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-50 p-5 rounded-2xl bg-brand-card/95 backdrop-blur-md border border-brand-border shadow-2xl text-xs text-slate-300 animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="flex items-start gap-3">
        <Cookie className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
        <div className="space-y-2">
          <p className="text-white font-semibold text-sm">Privacy & Cookie Preferences</p>
          <p className="leading-relaxed">
            We use essential cookies to ensure our quotation calculator and site function smoothly. We do not use intrusive tracking cookies.
            Read our{" "}
            <Link href="/cookies" className="text-brand-orange underline hover:text-white">
              Cookie Policy
            </Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="text-brand-orange underline hover:text-white">
              Privacy Policy
            </Link>.
          </p>
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleAccept}
              className="px-4 py-1.5 rounded-lg bg-brand-orange hover:bg-brand-orangeHover text-white font-semibold text-xs transition-colors"
            >
              Accept All
            </button>
            <button
              type="button"
              onClick={handleDecline}
              className="px-3 py-1.5 rounded-lg bg-brand-surface hover:bg-slate-800 text-slate-300 font-medium text-xs transition-colors border border-brand-border"
            >
              Necessary Only
            </button>
            <button
              type="button"
              onClick={() => setShow(false)}
              className="p-1.5 text-slate-400 hover:text-white ml-auto"
              aria-label="Dismiss banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}

