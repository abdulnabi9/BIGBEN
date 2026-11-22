"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteFormSchema, type QuoteFormData, SERVICE_OPTIONS, BUDGET_RANGES, TIMELINE_OPTIONS } from "@/lib/validation/quote-schema";
import { Check, ArrowRight, ArrowLeft, Send, CheckCircle2, AlertCircle, ShieldCheck, HelpCircle } from "lucide-react";
import Link from "next/link";

function QuotationWizardContent() {
  const searchParams = useSearchParams();
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    trigger,
    formState: { errors },
  } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      businessName: "",
      country: "United Kingdom",
      services: [],
      projectDescription: "",
      budgetRange: "1k-3k",
      timeline: "standard",
      preferredContact: "email",
      privacyConsent: true,
      marketingConsent: false,
    },
  });

  const selectedServices = watch("services") || [];
  const watchedValues = watch();

  // Pre-populate service or package from URL parameters
  useEffect(() => {
    const serviceParam = searchParams.get("service");
    const packageParam = searchParams.get("package");

    if (serviceParam) {
      const match = SERVICE_OPTIONS.find(
        (s) => s.id === serviceParam || s.category === serviceParam
      );
      const current = getValues("services") || [];
      if (match && !current.includes(match.id)) {
        setValue("services", [...current, match.id]);
      }
    } else if (packageParam) {
      if (packageParam.includes("startup")) {
        setValue("services", ["web-dev", "logo-branding", "business-cards", "seo-audit"]);
      } else if (packageParam.includes("restaurant")) {
        setValue("services", ["qr-menu", "restaurant-menu-design", "ai-promo-video", "reels-tiktok"]);
      } else if (packageParam.includes("monthly")) {
        setValue("services", ["ai-promo-video", "reels-tiktok", "social-management"]);
      } else if (packageParam.includes("cv") || packageParam.includes("career")) {
        setValue("services", ["cv-ats-package", "linkedin-optimisation"]);
      }
    }
  }, [searchParams, setValue, getValues]);

  const toggleService = (serviceId: string) => {
    if (selectedServices.includes(serviceId)) {
      setValue(
        "services",
        selectedServices.filter((id) => id !== serviceId)
      );
    } else {
      setValue("services", [...selectedServices, serviceId]);
    }
  };

  const handleNext = async () => {
    if (currentStep === 1) {
      const valid = await trigger(["fullName", "email", "phone", "country"]);
      if (valid) setCurrentStep(2);
    } else if (currentStep === 2) {
      const valid = await trigger("services");
      if (valid) setCurrentStep(3);
    } else if (currentStep === 3) {
      const valid = await trigger(["projectDescription", "budgetRange", "timeline", "preferredContact"]);
      if (valid) setCurrentStep(4);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as any);
    }
  };

  const onSubmit = async (data: QuoteFormData) => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to submit quotation request");
      }

      setIsSuccess(true);
    } catch (err: any) {
      setSubmitError(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-brand-surface border border-emerald-500/30 text-center space-y-6 shadow-2xl animate-in fade-in zoom-in-95 duration-400">
        <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto ring-8 ring-emerald-500/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl sm:text-3xl font-bold text-white">Quotation Request Received</h3>
          <p className="text-slate-300 max-w-lg mx-auto text-sm sm:text-base leading-relaxed">
            Thank you, <strong className="text-white">{watchedValues.fullName}</strong>. Your project specifications have been dispatched to our principal team at <span className="text-brand-orange font-medium">hello@bigbendesigns.co.uk</span>.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-brand-card/80 border border-brand-border text-xs sm:text-sm text-left max-w-md mx-auto space-y-2">
          <div className="text-slate-400 font-semibold uppercase tracking-wider text-[11px]">Request Summary</div>
          <div><strong className="text-slate-300">Services:</strong> {selectedServices.length} selected</div>
          <div><strong className="text-slate-300">Estimated Budget:</strong> {BUDGET_RANGES.find(b => b.id === watchedValues.budgetRange)?.label}</div>
          <div><strong className="text-slate-300">Expected Turnaround:</strong> {TIMELINE_OPTIONS.find(t => t.id === watchedValues.timeline)?.label}</div>
        </div>

        <p className="text-xs text-slate-400">
          We operate as an agile 100% online agency. A senior technical architect or designer will review your brief and respond within 24 business hours.
        </p>

        <div className="pt-4 flex justify-center gap-4">
          <Link
            href="/portfolio"
            className="px-6 py-2.5 rounded-full bg-brand-surface border border-brand-border text-white text-sm font-medium hover:bg-brand-card transition-colors"
          >
            Explore Portfolio
          </Link>
          <Link
            href="/"
            className="px-6 py-2.5 rounded-full bg-brand-orange text-white text-sm font-semibold hover:bg-brand-orangeHover transition-colors"
          >
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-brand-surface/90 border border-brand-border p-6 sm:p-10 shadow-2xl backdrop-blur-md">
      {/* Step Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 mb-2">
          <span className={currentStep >= 1 ? "text-brand-orange" : ""}>1. Contact Info</span>
          <span className={currentStep >= 2 ? "text-brand-orange" : ""}>2. Services</span>
          <span className={currentStep >= 3 ? "text-brand-orange" : ""}>3. Scope & Budget</span>
          <span className={currentStep >= 4 ? "text-brand-orange" : ""}>4. Review</span>
        </div>
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-brand-orange h-full transition-all duration-300 rounded-full"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* STEP 1: Contact Information */}
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Let&apos;s start with your details</h2>
              <p className="text-slate-400 text-sm mt-1">
                Tell us who we will be collaborating with on this project.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Name <span className="text-brand-orange">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder="e.g. Alexander Wright"
                  {...register("fullName")}
                  className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                />
                {errors.fullName && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.fullName.message}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Business Email <span className="text-brand-orange">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="alexander@company.co.uk"
                  {...register("email")}
                  className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                />
                {errors.email && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Phone Number <span className="text-brand-orange">*</span>
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder="+44 7911 123456"
                  {...register("phone")}
                  className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                />
                {errors.phone && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>{errors.phone.message}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="businessName" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Business / Brand Name (Optional)
                </label>
                <input
                  id="businessName"
                  type="text"
                  placeholder="Wright Global Ventures"
                  {...register("businessName")}
                  className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="country" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Country / Location <span className="text-brand-orange">*</span>
                </label>
                <input
                  id="country"
                  type="text"
                  placeholder="United Kingdom"
                  {...register("country")}
                  className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: Service Selection */}
        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Select Services Required</h2>
              <p className="text-slate-400 text-sm mt-1">
                Choose one or more capabilities you would like quoted.
              </p>
            </div>

            {errors.services && (
              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{errors.services.message}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[420px] overflow-y-auto pr-1">
              {SERVICE_OPTIONS.map((item) => {
                const isChecked = selectedServices.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleService(item.id)}
                    className={`flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all ${
                      isChecked
                        ? "bg-brand-orange/15 border-brand-orange text-white"
                        : "bg-brand-card/60 border-brand-border text-slate-300 hover:border-slate-700 hover:bg-brand-card"
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                        isChecked
                          ? "bg-brand-orange text-white"
                          : "border border-slate-600 bg-slate-800"
                      }`}
                    >
                      {isChecked && <Check className="w-3.5 h-3.5" />}
                    </div>
                    <div>
                      <div className="text-xs sm:text-sm font-semibold">{item.label}</div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                        {item.category.replace("-", " ")}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3: Project Scope & Budget */}
        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Project Scope & Timelines</h2>
              <p className="text-slate-400 text-sm mt-1">
                Help us understand your goals, target delivery date, and investment parameters.
              </p>
            </div>

            <div>
              <label htmlFor="projectDescription" className="block text-xs font-medium text-slate-300 mb-1.5">
                Brief Project Outline <span className="text-brand-orange">*</span>
              </label>
              <textarea
                id="projectDescription"
                rows={4}
                placeholder="Describe your current business, target audience, primary deliverables needed, or any benchmark websites..."
                {...register("projectDescription")}
                className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
              />
              {errors.projectDescription && (
                <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.projectDescription.message}</span>
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="budgetRange" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Estimated Investment Range
                </label>
                <select
                  id="budgetRange"
                  {...register("budgetRange")}
                  className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                >
                  {BUDGET_RANGES.map((b) => (
                    <option key={b.id} value={b.id} className="bg-brand-dark text-white">
                      {b.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="timeline" className="block text-xs font-medium text-slate-300 mb-1.5">
                  Target Delivery Timeframe
                </label>
                <select
                  id="timeline"
                  {...register("timeline")}
                  className="w-full px-4 py-3 rounded-xl bg-brand-card border border-brand-border text-white text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent transition-all"
                >
                  {TIMELINE_OPTIONS.map((t) => (
                    <option key={t.id} value={t.id} className="bg-brand-dark text-white">
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Preferred Initial Contact Method
              </label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    value="email"
                    {...register("preferredContact")}
                    className="text-brand-orange focus:ring-brand-orange"
                  />
                  <span>Email Correspondence</span>
                </label>
                <label className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 cursor-pointer">
                  <input
                    type="radio"
                    value="phone"
                    {...register("preferredContact")}
                    className="text-brand-orange focus:ring-brand-orange"
                  />
                  <span>Telephone / Call</span>
                </label>
              </div>
            </div>
          </div>
        )}

        {/* STEP 4: Review & Confirm */}
        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in duration-300">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white">Review & Submit Your Request</h2>
              <p className="text-slate-400 text-sm mt-1">
                Please confirm your details before dispatching your brief.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-brand-card border border-brand-border text-xs sm:text-sm space-y-3">
              <div className="flex justify-between border-b border-brand-border pb-2">
                <span className="text-slate-400">Name:</span>
                <span className="text-white font-medium">{watchedValues.fullName}</span>
              </div>
              <div className="flex justify-between border-b border-brand-border pb-2">
                <span className="text-slate-400">Email:</span>
                <span className="text-white font-medium">{watchedValues.email}</span>
              </div>
              <div className="flex justify-between border-b border-brand-border pb-2">
                <span className="text-slate-400">Phone:</span>
                <span className="text-white font-medium">{watchedValues.phone}</span>
              </div>
              {watchedValues.businessName && (
                <div className="flex justify-between border-b border-brand-border pb-2">
                  <span className="text-slate-400">Business:</span>
                  <span className="text-white font-medium">{watchedValues.businessName}</span>
                </div>
              )}
              <div className="border-b border-brand-border pb-2">
                <span className="text-slate-400 block mb-1">Selected Services ({selectedServices.length}):</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedServices.map((id) => {
                    const s = SERVICE_OPTIONS.find((opt) => opt.id === id);
                    return (
                      <span
                        key={id}
                        className="px-2 py-0.5 rounded-md bg-brand-surface border border-brand-border text-xs text-brand-orange"
                      >
                        {s?.label || id}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="flex justify-between border-b border-brand-border pb-2">
                <span className="text-slate-400">Budget Range:</span>
                <span className="text-white font-medium">
                  {BUDGET_RANGES.find((b) => b.id === watchedValues.budgetRange)?.label}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Timeframe:</span>
                <span className="text-white font-medium">
                  {TIMELINE_OPTIONS.find((t) => t.id === watchedValues.timeline)?.label}
                </span>
              </div>
            </div>

            {/* Hidden honeypot */}
            <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register("botCatch")} />

            {/* Privacy & Marketing Consent */}
            <div className="space-y-3 pt-2">
              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
                <input
                  type="checkbox"
                  {...register("privacyConsent")}
                  className="rounded border-slate-700 bg-brand-card text-brand-orange focus:ring-brand-orange mt-0.5"
                />
                <span>
                  I agree to the processing of my enquiry in accordance with the{" "}
                  <Link href="/privacy-policy" target="_blank" className="text-brand-orange hover:underline">
                    Privacy Policy
                  </Link>
                  . We protect your data and never sell it.
                </span>
              </label>
              {errors.privacyConsent && (
                <p className="text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errors.privacyConsent.message}</span>
                </p>
              )}

              <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-400">
                <input
                  type="checkbox"
                  {...register("marketingConsent")}
                  className="rounded border-slate-700 bg-brand-card text-brand-orange focus:ring-brand-orange mt-0.5"
                />
                <span>
                  (Optional) Receive occasional digital creative insights, AI video guides, and design updates from BIGBEN Designs Limited.
                </span>
              </label>
            </div>

            {submitError && (
              <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{submitError}</span>
              </div>
            )}
          </div>
        )}

        {/* Wizard Controls */}
        <div className="mt-8 pt-6 border-t border-brand-border flex items-center justify-between">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-card hover:bg-slate-800 text-slate-300 text-xs sm:text-sm font-semibold transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Zero-obligation quotation</span>
            </div>
          )}

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-brand-orange hover:bg-brand-orangeHover text-white text-xs sm:text-sm font-semibold shadow-lg shadow-brand-orange/20 transition-all ml-auto"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-brand-orange hover:bg-brand-orangeHover disabled:opacity-50 text-white text-xs sm:text-sm font-bold shadow-lg shadow-brand-orange/30 transition-all ml-auto cursor-pointer"
            >
              {isSubmitting ? (
                <span>Dispatching Brief...</span>
              ) : (
                <>
                  <span>Submit Quotation Request</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export function QuotationWizard() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-400">Loading quotation generator...</div>}>
      <QuotationWizardContent />
    </Suspense>
  );
}
