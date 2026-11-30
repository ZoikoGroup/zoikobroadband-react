"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Plus, Trash2 } from "lucide-react";

interface SitePortfolioEntry {
  readonly id: string;
  readonly name: string;
  readonly postcode: string;
  readonly status: "Review required";
}

const WORKLOAD_OPTIONS = [
  "Keep existing numbers",
  "New numbers",
  "Routing between sites",
  "Remote / mobile users",
  "Call recording",
  "Queues / reception",
] as const;

interface OutageToleranceOption {
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
}

const OUTAGE_TOLERANCE_OPTIONS: readonly OutageToleranceOption[] = [
  { id: "manage-for-a-while", title: "We can manage for a while" },
  {
    id: "short-outages-only",
    title: "Short outages only",
    subtitle: "Some sites are time-sensitive",
  },
  {
    id: "some-sites-must-stay-online",
    title: "Some sites must stay online",
    subtitle: "We'll discuss failover options",
  },
  { id: "not-sure", title: "Not sure" },
] as const;

interface SitePlanInquiryState {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  agreedToContact: boolean;
}

const INITIAL_INQUIRY_STATE: SitePlanInquiryState = {
  companyName: "",
  contactName: "",
  email: "",
  phone: "",
  agreedToContact: false,
};

export default function BuildYourSitePortfolioSection() {
  const [siteName, setSiteName] = useState<string>("");
  const [postcode, setPostcode] = useState<string>("");
  const [sites, setSites] = useState<SitePortfolioEntry[]>([]);
  const [workloads, setWorkloads] = useState<string[]>([]);
  const [outageTolerance, setOutageTolerance] = useState<string>("");
  const [inquiry, setInquiry] = useState<SitePlanInquiryState>(
    INITIAL_INQUIRY_STATE,
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedReceipt, setSubmittedReceipt] = useState<string | null>(null);

  const handleAddSite = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    const trimmedName = siteName.trim();
    const trimmedPostcode = postcode.trim().toUpperCase();

    if (!trimmedName && !trimmedPostcode) {
      setErrorMessage("Please enter a site name or UK postcode before adding.");
      return;
    }

    const newEntry: SitePortfolioEntry = {
      id: `${Date.now()}-${sites.length + 1}`,
      name: trimmedName || `Site ${sites.length + 1}`,
      postcode: trimmedPostcode || "Postcode to confirm",
      status: "Review required",
    };

    setSites((prev) => [...prev, newEntry]);
    setSiteName("");
    setPostcode("");
    if (errorMessage) setErrorMessage(null);
  };

  const handleRemoveSite = (id: string) => {
    setSites((prev) => prev.filter((item) => item.id !== id));
  };

  const toggleWorkload = (option: string) => {
    setWorkloads((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option],
    );
    if (errorMessage) setErrorMessage(null);
  };

  const handleInquiryChange = (
    field: keyof Omit<SitePlanInquiryState, "agreedToContact">,
    value: string,
  ) => {
    setInquiry((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const handleSubmitPlan = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (sites.length === 0) {
      setErrorMessage("Please add at least one site to your portfolio first.");
      return;
    }

    if (
      !inquiry.companyName.trim() ||
      !inquiry.contactName.trim() ||
      !inquiry.email.trim()
    ) {
      setErrorMessage(
        "Please complete your company name, contact name, and email address.",
      );
      return;
    }

    if (!inquiry.agreedToContact) {
      setErrorMessage(
        "Please confirm you agree to be contacted about this inquiry.",
      );
      return;
    }

    const code =
      inquiry.companyName
        .replace(/[^a-zA-Z0-9]/g, "")
        .toUpperCase()
        .slice(0, 4) || "SITE";
    const receipt = `ZKMS-${code}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedReceipt(receipt);
  };

  const handleResetPlan = () => {
    setSites([]);
    setWorkloads([]);
    setOutageTolerance("");
    setInquiry(INITIAL_INQUIRY_STATE);
    setSiteName("");
    setPostcode("");
    setErrorMessage(null);
    setSubmittedReceipt(null);
  };

  return (
    <section
      id="plan-my-sites"
      aria-label="Build your site portfolio"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-11">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PLAN MY SITES
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight mb-3">
            Build your site portfolio
          </h2>

          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Add each location you want phones at. We&apos;ll review voice
            readiness separately for every one &mdash; statuses stay
            &ldquo;Review required&rdquo; until our team confirms. We don&apos;t
            ask for account numbers here, and nothing is ordered.
          </p>
        </div>

        {/* Add Site Bar */}
        <div className="bg-white border border-gray-200/90 rounded-2xl p-4 sm:p-5 mb-4 shadow-2xs">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
            <div className="sm:col-span-5">
              <label
                htmlFor="portfolio-site-name"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                Site name or label
              </label>
              <input
                id="portfolio-site-name"
                type="text"
                value={siteName}
                onChange={(e) => setSiteName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSite();
                  }
                }}
                placeholder="e.g. Head office, Branch A"
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#073763] focus:ring-2 focus:ring-[#073763]/15"
              />
            </div>

            <div className="sm:col-span-4">
              <label
                htmlFor="portfolio-uk-postcode"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                UK postcode
              </label>
              <input
                id="portfolio-uk-postcode"
                type="text"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddSite();
                  }
                }}
                placeholder="e.g. SW1A 1AA"
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#073763] focus:ring-2 focus:ring-[#073763]/15"
              />
            </div>

            <div className="sm:col-span-3">
              <button
                type="button"
                onClick={() => handleAddSite()}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <span>Add site</span>
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Empty State or Added Sites List */}
        {sites.length === 0 ? (
          <div className="bg-[#F8FAFC] border border-gray-200/80 rounded-2xl px-5 py-4 mb-10 text-center text-xs text-gray-500">
            No sites added yet. Add your first location above &mdash; add two or
            more to plan them together.
          </div>
        ) : (
          <div className="bg-white border border-gray-200/90 rounded-2xl p-4 mb-10 space-y-2.5 shadow-2xs">
            {sites.map((site) => (
              <div
                key={site.id}
                className="flex items-center justify-between gap-4 rounded-xl bg-[#F8FAFC] border border-gray-200/75 px-4 py-2.5"
              >
                <div className="min-w-0 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-xs sm:text-sm font-bold text-[#0E2F52]">
                    {site.name}
                  </span>
                  <span className="text-xs text-gray-500">{site.postcode}</span>
                  <span className="inline-flex items-center rounded-full bg-[#FEF4DC] px-2.5 py-0.5 text-[11px] font-bold text-[#B45309]">
                    {site.status}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveSite(site.id)}
                  aria-label={`Remove ${site.name}`}
                  className="text-gray-400 hover:text-[#7F1D1D] p-1.5 rounded-lg transition-colors cursor-pointer shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Needs Matrix: Workloads & Outage Tolerance */}
        <div className="mb-10">
          <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52] mb-1">
            What do your sites need from phones?
          </h3>
          <p className="text-xs text-gray-500 mb-6">
            Tick what applies across your estate. This guides the conversation
            &mdash; it doesn&apos;t imply any feature is included or available.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            {/* Left Sub-column: Workloads (Multi-select) */}
            <div>
              <h4 className="text-xs font-extrabold text-[#0E2F52] mb-3">
                Workloads
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {WORKLOAD_OPTIONS.map((option) => {
                  const isChecked = workloads.includes(option);

                  return (
                    <button
                      key={option}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleWorkload(option)}
                      className={`w-full rounded-xl px-4 py-3 flex items-center gap-3 text-left min-h-[58px] transition-all cursor-pointer ${
                        isChecked
                          ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                          : "bg-white border border-gray-200/90 hover:border-gray-300"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? "bg-[#073763] border-[#073763] text-white"
                            : "bg-white border-slate-300"
                        }`}
                      >
                        {isChecked && (
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        )}
                      </span>

                      <span className="text-xs font-bold text-[#0E2F52] leading-snug">
                        {option}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Sub-column: If a site's phones go down... (Single-select) */}
            <div>
              <h4 className="text-xs font-extrabold text-[#0E2F52] mb-3">
                If a site&apos;s phones go down&hellip;
              </h4>
              <div
                role="radiogroup"
                aria-label="If a site's phones go down"
                className="space-y-2.5"
              >
                {OUTAGE_TOLERANCE_OPTIONS.map((option) => {
                  const isSelected = outageTolerance === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => {
                        setOutageTolerance(option.id);
                        if (errorMessage) setErrorMessage(null);
                      }}
                      className={`w-full rounded-xl px-4 py-3 flex items-center gap-3 text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                          : "bg-white border border-gray-200/90 hover:border-gray-300"
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                          isSelected ? "border-[#073763]" : "border-slate-300"
                        }`}
                      >
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-[#073763]" />
                        )}
                      </span>

                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#0E2F52] leading-snug">
                          {option.title}
                        </div>
                        {option.subtitle && (
                          <div className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                            {option.subtitle}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Send Your Plan to Our Team Card */}
        <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-xs">
          {submittedReceipt ? (
            <div
              role="status"
              aria-live="polite"
              className="bg-[#FFFDF7] border border-[#F59E0B]/70 rounded-xl p-5 space-y-2.5"
            >
              <div className="text-sm sm:text-base font-extrabold text-[#0E2F52]">
                Site plan prepared for specialist review ({submittedReceipt})
              </div>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                Nothing has been ordered, ported or activated. Your{" "}
                <strong className="font-bold text-[#0E2F52]">
                  {sites.length}
                </strong>{" "}
                site{sites.length === 1 ? "" : "s"} remain marked &ldquo;Review
                required&rdquo; until our team confirms per-site readiness and
                follows up at{" "}
                <strong className="font-bold text-[#0E2F52]">
                  {inquiry.email}
                </strong>
                .
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleResetPlan}
                  className="inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  Start another site plan
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitPlan} noValidate className="space-y-4">
              <div className="mb-2">
                <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52] mb-1">
                  Send your plan to our team
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  We&apos;ll review availability for each site and come back
                  with a suitable design and per-site costs. This is a
                  non-binding inquiry &mdash; nothing is ordered.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="site-plan-company"
                    className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
                  >
                    Company name
                  </label>
                  <input
                    id="site-plan-company"
                    type="text"
                    value={inquiry.companyName}
                    onChange={(e) =>
                      handleInquiryChange("companyName", e.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#073763] focus:ring-2 focus:ring-[#073763]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="site-plan-contact"
                    className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
                  >
                    Contact name
                  </label>
                  <input
                    id="site-plan-contact"
                    type="text"
                    value={inquiry.contactName}
                    onChange={(e) =>
                      handleInquiryChange("contactName", e.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#073763] focus:ring-2 focus:ring-[#073763]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="site-plan-email"
                    className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="site-plan-email"
                    type="email"
                    value={inquiry.email}
                    onChange={(e) =>
                      handleInquiryChange("email", e.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#073763] focus:ring-2 focus:ring-[#073763]/15"
                  />
                </div>

                <div>
                  <label
                    htmlFor="site-plan-phone"
                    className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
                  >
                    Phone{" "}
                    <span className="font-normal text-gray-400">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="site-plan-phone"
                    type="tel"
                    value={inquiry.phone}
                    onChange={(e) =>
                      handleInquiryChange("phone", e.target.value)
                    }
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#073763] focus:ring-2 focus:ring-[#073763]/15"
                  />
                </div>
              </div>

              {/* Explicit Consent Checkbox Box */}
              <div className="bg-[#F8FAFC] border border-gray-200/80 rounded-xl px-4 py-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={inquiry.agreedToContact}
                  onClick={() => {
                    setInquiry((prev) => ({
                      ...prev,
                      agreedToContact: !prev.agreedToContact,
                    }));
                    if (errorMessage) setErrorMessage(null);
                  }}
                  className="w-full flex items-start gap-3 text-left cursor-pointer"
                >
                  <span
                    className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                      inquiry.agreedToContact
                        ? "bg-[#073763] border-[#073763] text-white"
                        : "bg-white border-slate-300"
                    }`}
                  >
                    {inquiry.agreedToContact && (
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    )}
                  </span>

                  <span className="text-xs leading-relaxed">
                    <span className="block font-bold text-[#0E2F52]">
                      I agree to be contacted about this inquiry
                    </span>
                    <span className="block text-gray-500 mt-0.5">
                      We&apos;ll use your details to respond, in line with our{" "}
                      <Link
                        href="/privacy-notice"
                        onClick={(e) => e.stopPropagation()}
                        className="underline underline-offset-2 hover:text-[#0E2F52]"
                      >
                        Privacy Notice
                      </Link>
                      . This box is not pre-ticked.
                    </span>
                  </span>
                </button>
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="text-xs sm:text-sm font-medium text-[#7F1D1D] bg-[#FDF2EF] border border-[#F3D1C8] rounded-xl px-4 py-2.5"
                >
                  {errorMessage}
                </p>
              )}

              {/* Submit Button + Receipt Note */}
              <div className="pt-1 flex flex-wrap items-center gap-3.5">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer group"
                >
                  <span>Send my site plan</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>

                <span className="text-[11px] text-gray-400">
                  We&apos;ll send a receipt reference and follow up by email.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
