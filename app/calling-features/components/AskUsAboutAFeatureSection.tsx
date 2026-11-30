"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";

interface AskUsAboutAFeatureSectionProps {
  readonly selectedFeatures?: readonly string[];
  readonly focusedFeature?: string | null;
  readonly onRemoveFeature?: (featureName: string) => void;
  readonly onClearFeatures?: () => void;
}

interface EnquiryFormState {
  readonly companyName: string;
  readonly contactName: string;
  readonly email: string;
  readonly phone: string;
  readonly notes: string;
  readonly agreedToContact: boolean;
}

const INITIAL_FORM_STATE: EnquiryFormState = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  notes: "",
  agreedToContact: false,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AskUsAboutAFeatureSection({
  selectedFeatures = [],
  focusedFeature = null,
  onRemoveFeature,
  onClearFeatures,
}: AskUsAboutAFeatureSectionProps) {
  const [localFeatures, setLocalFeatures] = useState<string[]>([
    ...selectedFeatures,
  ]);
  const [formState, setFormState] =
    useState<EnquiryFormState>(INITIAL_FORM_STATE);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedReference, setSubmittedReference] = useState<string | null>(
    null,
  );

  useEffect(() => {
    setLocalFeatures([...selectedFeatures]);
  }, [selectedFeatures]);

  useEffect(() => {
    if (!focusedFeature) return;

    setLocalFeatures((prev) =>
      prev.includes(focusedFeature) ? prev : [...prev, focusedFeature],
    );
    setFormState((prev) => {
      if (prev.notes.toLowerCase().includes(focusedFeature.toLowerCase())) {
        return prev;
      }
      const nextNote = prev.notes.trim()
        ? `${prev.notes.trim()}\nFeature to check: ${focusedFeature}`
        : `Feature to check: ${focusedFeature}`;
      return { ...prev, notes: nextNote };
    });
  }, [focusedFeature]);

  const handleRemoveChip = (featureName: string) => {
    setLocalFeatures((prev) => prev.filter((item) => item !== featureName));
    onRemoveFeature?.(featureName);
  };

  const handleClearAllChips = () => {
    setLocalFeatures([]);
    onClearFeatures?.();
  };

  const handleFieldChange = <K extends keyof EnquiryFormState>(
    field: K,
    value: EnquiryFormState[K],
  ) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    if (validationError) setValidationError(null);
    if (submittedReference) setSubmittedReference(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedCompany = formState.companyName.trim();
    const trimmedContact = formState.contactName.trim();
    const trimmedEmail = formState.email.trim();

    if (!trimmedCompany) {
      setValidationError("Please enter your company name.");
      return;
    }

    if (!trimmedContact) {
      setValidationError("Please enter your contact name.");
      return;
    }

    if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
      setValidationError("Please enter a valid email address.");
      return;
    }

    if (!formState.agreedToContact) {
      setValidationError(
        "Please tick the consent box so we can respond to your enquiry.",
      );
      return;
    }

    setIsSubmitting(true);
    setValidationError(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      const refCode = `CF-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedReference(refCode);
      setFormState(INITIAL_FORM_STATE);
    } catch {
      setValidationError(
        "We could not submit your request right now. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="ask-about-a-feature"
      aria-label="Ask us about a feature"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              REVIEW &amp; REQUEST
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Ask us about a feature
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Add features to compare, then ask us to confirm them. We&apos;ll
            check what&apos;s available for your plan and set out any costs
            (incl VAT) &mdash; nothing is activated from this page, and
            there&apos;s no pre-ticked marketing opt-in.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-sm">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Selected Features Summary */}
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="block text-xs sm:text-[13px] font-extrabold text-[#0E2F52]">
                  Features you&apos;re interested in
                </span>

                {localFeatures.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearAllChips}
                    className="text-[11px] font-bold text-[#073763] hover:underline underline-offset-2 cursor-pointer"
                  >
                    Clear selection
                  </button>
                )}
              </div>

              {localFeatures.length === 0 ? (
                <p className="text-xs text-gray-500">
                  None selected yet &mdash; tick &ldquo;Add to compare&rdquo; on
                  any feature above.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2 pt-1">
                  {localFeatures.map((featureName) => (
                    <span
                      key={featureName}
                      className="inline-flex items-center gap-1.5 bg-[#EEF4FA] text-[#0E2F52] border border-[#DCE8F3] rounded-lg px-2.5 py-1 text-xs font-semibold"
                    >
                      <span>{featureName}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveChip(featureName)}
                        aria-label={`Remove ${featureName}`}
                        className="text-gray-500 hover:text-[#0E2F52] cursor-pointer"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Row 1: Company name & Contact name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="feature-enquiry-company"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Company name
                </label>
                <input
                  id="feature-enquiry-company"
                  type="text"
                  autoComplete="organization"
                  value={formState.companyName}
                  onChange={(e) =>
                    handleFieldChange("companyName", e.target.value)
                  }
                  className="w-full bg-white text-[#0E2F52] text-sm px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A3A66] focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="feature-enquiry-contact"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Contact name
                </label>
                <input
                  id="feature-enquiry-contact"
                  type="text"
                  autoComplete="name"
                  value={formState.contactName}
                  onChange={(e) =>
                    handleFieldChange("contactName", e.target.value)
                  }
                  className="w-full bg-white text-[#0E2F52] text-sm px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A3A66] focus:border-transparent transition-colors"
                />
              </div>
            </div>

            {/* Row 2: Email & Phone (optional) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="feature-enquiry-email"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="feature-enquiry-email"
                  type="email"
                  autoComplete="email"
                  value={formState.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  className="w-full bg-white text-[#0E2F52] text-sm px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A3A66] focus:border-transparent transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="feature-enquiry-phone"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Phone{" "}
                  <span className="text-gray-400 font-normal">(optional)</span>
                </label>
                <input
                  id="feature-enquiry-phone"
                  type="tel"
                  autoComplete="tel"
                  value={formState.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  className="w-full bg-white text-[#0E2F52] text-sm px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A3A66] focus:border-transparent transition-colors"
                />
              </div>
            </div>

            {/* Row 3: Anything else we should know? (optional) */}
            <div>
              <label
                htmlFor="feature-enquiry-notes"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Anything else we should know?{" "}
                <span className="text-gray-400 font-normal">(optional)</span>
              </label>
              <textarea
                id="feature-enquiry-notes"
                rows={3}
                value={formState.notes}
                onChange={(e) => handleFieldChange("notes", e.target.value)}
                placeholder="e.g. 8 users, out-of-hours routing, recording for the sales team..."
                className="w-full bg-white text-[#0E2F52] placeholder:text-gray-400 text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#0A3A66] focus:border-transparent transition-colors resize-y min-h-[84px]"
              />
            </div>

            {/* Consent Checkbox Container (Unchecked by default) */}
            <div className="bg-[#F8FAFC] border border-gray-200/80 rounded-2xl px-4 py-3.5">
              <label
                htmlFor="feature-enquiry-consent"
                className="flex items-start gap-3 cursor-pointer select-none"
              >
                <input
                  id="feature-enquiry-consent"
                  type="checkbox"
                  checked={formState.agreedToContact}
                  onChange={(e) =>
                    handleFieldChange("agreedToContact", e.target.checked)
                  }
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#073763] focus:ring-[#0A3A66] shrink-0 cursor-pointer"
                />
                <span className="text-xs leading-relaxed">
                  <span className="block font-bold text-[#0E2F52]">
                    I agree to be contacted about this enquiry
                  </span>
                  <span className="block text-gray-500 mt-0.5">
                    We&apos;ll use your details to respond to this request, in
                    line with our{" "}
                    <Link
                      href="/privacy-notice"
                      className="underline underline-offset-2 hover:text-[#0E2F52]"
                    >
                      Privacy Notice
                    </Link>
                    . This box is not pre-ticked.
                  </span>
                </span>
              </label>
            </div>

            {/* Validation Error */}
            {validationError && (
              <div
                role="alert"
                className="flex items-center gap-2 text-xs text-[#9E2A1C] bg-[#FDF4F2] border border-[#F2C6BE] rounded-xl px-4 py-3"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            {/* Confirmation Receipt */}
            {submittedReference && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-start gap-3 text-xs sm:text-[13px] text-[#0E2F52] bg-[#F8FAFC] border border-gray-200/90 rounded-2xl p-4"
              >
                <CheckCircle2 className="w-4.5 h-4.5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold">
                    Enquiry logged &mdash; reference {submittedReference}
                  </p>
                  <p className="text-gray-600 mt-0.5 leading-relaxed">
                    Nothing has been activated or ordered. We&apos;ll send a
                    receipt reference and follow up by email to confirm plan
                    availability, compatibility and any costs (incl VAT).
                  </p>
                </div>
              </div>
            )}

            {/* Submit Button & Follow-Up Note */}
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors shadow-2xs shrink-0 cursor-pointer group"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending request...</span>
                  </>
                ) : (
                  <>
                    <span>Request a tailored quote</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>

              <span className="text-xs text-gray-500">
                We&apos;ll send a receipt reference and follow up by email.
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
