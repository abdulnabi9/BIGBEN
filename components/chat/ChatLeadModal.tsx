"use client";

import React, { useState } from "react";
import { X, CheckCircle, AlertCircle, Loader2, Send } from "lucide-react";
import { VERIFIED_SERVICES, VERIFIED_PACKAGES } from "@/lib/ai/knowledge-base";

interface ChatLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (summary: string) => void;
}

export function ChatLeadModal({ isOpen, onClose, onSuccess }: ChatLeadModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Custom Website & E-commerce Development",
    description: "",
    budget: "£1,000 - £3,000",
    timeline: "Within 1 Month",
    consent: false,
    botCatch: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim() || formData.name.length < 2) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!formData.description.trim() || formData.description.length < 10) {
      setError("Please provide at least a brief 10-character description of your project.");
      return;
    }

    if (!formData.consent) {
      setError("Please confirm your consent to process this quotation enquiry.");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch("/api/chat/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry.");
      }

      setSuccessData(data);
      onSuccess(
        `Thank you ${formData.name}! Your enquiry for **${formData.service}** has been received (Ref: **${data.referenceId}**). We will review your brief and contact you at **${formData.email}**.`
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred. Please try again or email hello@bigbendesigns.co.uk."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      className="absolute inset-0 z-30 bg-[#080D1B]/95 backdrop-blur-md p-4 sm:p-5 flex flex-col justify-between overflow-y-auto animate-fade-in"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h3 id="lead-modal-title" className="text-sm font-bold text-white flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            Project Enquiry & Quotation Brief
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Bespoke quotation from BIGBEN Designs Limited
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close enquiry form"
          className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {successData ? (
        <div className="my-auto py-6 text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-brand-azure/20 text-brand-azure flex items-center justify-center mx-auto border border-brand-azure/30">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h4 className="text-base font-bold text-white">Enquiry Received!</h4>
          <p className="text-xs text-slate-300 max-w-xs mx-auto">
            Your reference code is{" "}
            <span className="font-mono text-brand-orange font-bold">
              {successData.referenceId}
            </span>
            . Our creative director will review your requirements and respond shortly.
          </p>
          <button
            onClick={onClose}
            className="mt-4 px-4 py-2 rounded-xl bg-brand-royal hover:bg-brand-blue text-white text-xs font-semibold transition-all shadow-md"
          >
            Return to Conversation
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3 my-2 text-xs">
          {error && (
            <div className="p-2.5 rounded-lg bg-brand-red/15 border border-brand-red/30 text-red-200 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-brand-red shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Bot Honeypot */}
          <input
            type="text"
            name="botCatch"
            value={formData.botCatch}
            onChange={(e) => setFormData({ ...formData, botCatch: e.target.value })}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Your Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Alex Morgan"
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-azure text-xs"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="alex@company.co.uk"
                className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-azure text-xs"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">
              Select Desired Service or Turnkey Pack *
            </label>
            <select
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full px-3 py-2 rounded-lg bg-brand-navy border border-white/10 text-white focus:outline-none focus:border-brand-azure text-xs"
            >
              <optgroup label="Turnkey Packages">
                {VERIFIED_PACKAGES.map((p, idx) => (
                  <option key={`pkg-${idx}`} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Individual Services">
                {VERIFIED_SERVICES.map((s, idx) => (
                  <option key={`srv-${idx}`} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 font-medium mb-1">
              Project Brief / Requirements *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Tell us what you'd like to build, key goals, and any relevant links..."
              className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-brand-azure text-xs resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Estimated Budget (Optional)
              </label>
              <select
                value={formData.budget}
                onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-brand-navy border border-white/10 text-white focus:outline-none focus:border-brand-azure text-xs"
              >
                <option value="Under £1,000">Under £1,000</option>
                <option value="£1,000 - £3,000">£1,000 - £3,000</option>
                <option value="£3,000 - £5,000">£3,000 - £5,000</option>
                <option value="£5,000 - £10,000">£5,000 - £10,000</option>
                <option value="£10,000+">£10,000+</option>
                <option value="Flexible / Need advice">Flexible / Need advice</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 font-medium mb-1">
                Target Timeline (Optional)
              </label>
              <select
                value={formData.timeline}
                onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-brand-navy border border-white/10 text-white focus:outline-none focus:border-brand-azure text-xs"
              >
                <option value="Urgent (1 - 2 weeks)">Urgent (1 - 2 weeks)</option>
                <option value="Within 1 Month">Within 1 Month</option>
                <option value="1 - 3 Months">1 - 3 Months</option>
                <option value="Flexible">Flexible</option>
              </select>
            </div>
          </div>

          {/* Consent Checkbox */}
          <div className="pt-1">
            <label className="flex items-start gap-2 cursor-pointer text-slate-300">
              <input
                type="checkbox"
                required
                checked={formData.consent}
                onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                className="mt-0.5 rounded bg-white/5 border-white/20 text-brand-azure focus:ring-0"
              />
              <span className="text-[11px] leading-tight text-slate-400">
                I consent to BIGBEN Designs Limited processing my details to prepare this quotation in accordance with the{" "}
                <a href="/privacy-policy" target="_blank" className="text-brand-orange underline">
                  Privacy Policy
                </a>.
              </span>
            </label>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-3 py-2 rounded-lg text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-brand-royal to-brand-orange hover:opacity-95 text-white font-semibold transition-all flex items-center gap-1.5 shadow-md disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  Submit Quotation Brief
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

