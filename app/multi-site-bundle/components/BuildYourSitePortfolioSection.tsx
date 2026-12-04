"use client";

import React, { useState } from "react";
import { ArrowRight, Check, Plus, Trash2 } from "lucide-react";

export interface SitePortfolioItem {
  readonly id: string;
  readonly label: string;
  readonly postcode: string;
  readonly status: string;
}

export type WorkloadOptionId =
  | "business-voice"
  | "mobile"
  | "backup-recovery"
  | "security"
  | "static-ip"
  | "shared-central-services";

export type OutageToleranceOptionId =
  | "manage-for-a-while"
  | "short-outages-only"
  | "some-sites-must-stay-online"
  | "not-sure";

interface WorkloadOption {
  readonly id: WorkloadOptionId;
  readonly label: string;
}

interface OutageToleranceOption {
  readonly id: OutageToleranceOptionId;
  readonly title: string;
  readonly subtitle?: string;
}

const WORKLOAD_OPTIONS: readonly WorkloadOption[] = [
  { id: "business-voice", label: "Business voice" },
  { id: "mobile", label: "Mobile" },
  { id: "backup-recovery", label: "Backup & recovery" },
  { id: "security", label: "Security" },
  { id: "static-ip", label: "Static IP" },
  { id: "shared-central-services", label: "Shared / central services" },
] as const;

const OUTAGE_TOLERANCE_OPTIONS: readonly OutageToleranceOption[] = [
  {
    id: "manage-for-a-while",
    title: "We can manage for a while",
  },
  {
    id: "short-outages-only",
    title: "Short outages only",
    subtitle: "Some sites are time-sensitive",
  },
  {
    id: "some-sites-must-stay-online",
    title: "Some sites must stay online",
    subtitle: "We\u2019ll discuss failover options",
  },
  {
    id: "not-sure",
    title: "Not sure",
  },
] as const;

export default function BuildYourSitePortfolioSection() {
  const [siteLabelInput, setSiteLabelInput] = useState<string>("");
  const [postcodeInput, setPostcodeInput] = useState<string>("");
  const [sites, setSites] = useState<readonly SitePortfolioItem[]>([]);

  const [selectedWorkloads, setSelectedWorkloads] = useState<
    readonly WorkloadOptionId[]
  >([]);
  const [selectedOutageOption, setSelectedOutageOption] =
    useState<OutageToleranceOptionId | null>(null);

  const [companyName, setCompanyName] = useState<string>("");
  const [contactName, setContactName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [agreedToContact, setAgreedToContact] = useState<boolean>(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<string | null>(null);

  const handleAddSite = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedLabel = siteLabelInput.trim();
    const trimmedPostcode = postcodeInput.trim().toUpperCase();

    if (!trimmedLabel && !trimmedPostcode) {
      return;
    }

    const nextSite: SitePortfolioItem = {
      id: `${Date.now()}-${sites.length + 1}`,
      label: trimmedLabel || `Site ${sites.length + 1}`,
      postcode: trimmedPostcode || "Postcode pending",
      status: "Review required",
    };

    setSites((prev) => [...prev, nextSite]);
    setSiteLabelInput("");
    setPostcodeInput("");
  };

  const handleRemoveSite = (siteId: string) => {
    setSites((prev) => prev.filter((item) => item.id !== siteId));
  };

  const handleToggleWorkload = (workloadId: WorkloadOptionId) => {
    setSelectedWorkloads((prev) =>
      prev.includes(workloadId)
        ? prev.filter((item) => item !== workloadId)
        : [...prev, workloadId],
    );
  };

  const handleSubmitPlan = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!agreedToContact) {
      return;
    }

    const referenceCode = `MS-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedReceipt(referenceCode);
  };

  return (
    <section
      id="plan-my-sites"
      aria-label="Build your site portfolio"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PLAN MY SITES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Build your site portfolio
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Add each location you want in the bundle. We&apos;ll review each
            site separately &mdash; statuses stay &ldquo;Review required&rdquo;
            until our team confirms. We don&apos;t ask for account numbers here,
            and nothing is ordered.
          </p>
        </div>

        <form
          onSubmit={handleAddSite}
          className="bg-white border border-gray-200/90 rounded-2xl p-5 sm:p-6 mb-4 shadow-2xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className="md:col-span-5">
              <label
                htmlFor="site-name-label"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                Site name or label
              </label>
              <input
                id="site-name-label"
                type="text"
                value={siteLabelInput}
                onChange={(e) => setSiteLabelInput(e.target.value)}
                placeholder="e.g. Head office, Branch A"
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-[13px] text-[#0E2F52] placeholder:text-gray-400 focus:border-[#0A3A66] focus:outline-none"
              />
            </div>

            <div className="md:col-span-5">
              <label
                htmlFor="site-uk-postcode"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                UK postcode
              </label>
              <input
                id="site-uk-postcode"
                type="text"
                value={postcodeInput}
                onChange={(e) => setPostcodeInput(e.target.value)}
                placeholder="e.g. SW1A 1AA"
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-[13px] text-[#0E2F52] placeholder:text-gray-400 focus:border-[#0A3A66] focus:outline-none"
              />
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs sm:text-[13px] px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <span>Add site</span>
                <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </form>

        {sites.length === 0 ? (
          <div className="bg-white border border-gray-200/90 rounded-2xl px-5 py-6 text-center mb-10 shadow-2xs">
            <p className="text-xs text-gray-500">
              No sites added yet. Add your first location above &mdash; add two
              or more to plan them together.
            </p>
          </div>
        ) : (
          <div className="bg-white border border-gray-200/90 rounded-2xl divide-y divide-gray-100 mb-10 shadow-2xs overflow-hidden">
            {sites.map((site) => (
              <div
                key={site.id}
                className="px-5 py-3.5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-extrabold text-[#0E2F52] truncate">
                    {site.label}
                  </div>
                  <div className="text-[11px] text-gray-500 mt-0.5">
                    {site.postcode}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="bg-[#FEF3C7] text-[#92400E] text-[10px] font-bold px-2.5 py-1 rounded-full">
                    {site.status}
                  </span>

                  <button
                    type="button"
                    aria-label={`Remove ${site.label}`}
                    onClick={() => handleRemoveSite(site.id)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mb-10">
          <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52] mb-1">
            What do your sites need in the bundle?
          </h3>
          <p className="text-xs text-gray-500 mb-6">
            Tick what applies across your estate. This guides the conversation
            &mdash; it doesn&apos;t imply any feature is included or available.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-6">
              <div className="text-xs font-extrabold text-[#0E2F52] mb-3">
                Workloads
              </div>

              <div
                role="group"
                aria-label="Workloads"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              >
                {WORKLOAD_OPTIONS.map((workload) => {
                  const isChecked = selectedWorkloads.includes(workload.id);

                  return (
                    <button
                      key={workload.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => handleToggleWorkload(workload.id)}
                      className={`min-h-[54px] rounded-xl px-4 py-3 flex items-center gap-3 text-left transition-all cursor-pointer ${
                        isChecked
                          ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66]"
                          : "bg-white border border-gray-200/90 hover:border-gray-300"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? "bg-[#073763] text-white"
                            : "bg-white border border-gray-300"
                        }`}
                      >
                        {isChecked && (
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        )}
                      </span>

                      <span className="text-xs font-bold text-[#0E2F52] leading-snug">
                        {workload.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="text-xs font-extrabold text-[#0E2F52] mb-3">
                If a site goes down...
              </div>

              <div
                role="radiogroup"
                aria-label="If a site goes down"
                className="space-y-3"
              >
                {OUTAGE_TOLERANCE_OPTIONS.map((option) => {
                  const isSelected = selectedOutageOption === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedOutageOption(option.id)}
                      className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer ${
                        isSelected
                          ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66]"
                          : "bg-white border border-gray-200/90 hover:border-gray-300"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isSelected
                            ? "bg-[#073763] text-white"
                            : "bg-white border border-gray-300"
                        }`}
                      >
                        {isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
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

        <form
          onSubmit={handleSubmitPlan}
          className="bg-white border border-gray-200/90 rounded-3xl p-6 sm:p-8 shadow-sm"
        >
          <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52] mb-1">
            Send your plan to our team
          </h3>
          <p className="text-xs text-gray-500 mb-6 leading-relaxed">
            We&apos;ll review availability for each site and come back with a
            suitable design and per-site costs. This is a non-binding inquiry
            &mdash; nothing is ordered.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label
                htmlFor="portfolio-company-name"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                Company name
              </label>
              <input
                id="portfolio-company-name"
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-[13px] text-[#0E2F52] focus:border-[#0A3A66] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="portfolio-contact-name"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                Contact name
              </label>
              <input
                id="portfolio-contact-name"
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-[13px] text-[#0E2F52] focus:border-[#0A3A66] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="portfolio-email"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                Email
              </label>
              <input
                id="portfolio-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-[13px] text-[#0E2F52] focus:border-[#0A3A66] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="portfolio-phone"
                className="block text-[11px] font-bold text-[#0E2F52] mb-1.5"
              >
                Phone{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <input
                id="portfolio-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-[13px] text-[#0E2F52] focus:border-[#0A3A66] focus:outline-none"
              />
            </div>
          </div>

          <label className="rounded-xl border border-gray-200/90 bg-white px-4 py-3.5 flex items-start gap-3 mb-6 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={agreedToContact}
              onChange={(e) => setAgreedToContact(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-gray-300 text-[#073763] focus:ring-[#0A3A66]"
            />
            <div>
              <div className="text-xs font-bold text-[#0E2F52] leading-snug">
                I agree to be contacted about this inquiry
              </div>
              <div className="text-[11px] text-gray-500 mt-0.5 leading-snug">
                We&apos;ll use your details to respond, in line with our Privacy
                Notice. This box is not pre-ticked.
              </div>
            </div>
          </label>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors shadow-2xs cursor-pointer group"
            >
              <span>Send my site plan</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>

            <span className="text-[11px] text-gray-500">
              {submittedReceipt
                ? `Receipt reference ${submittedReceipt} sent by email.`
                : "We'll send a receipt reference and follow up by email."}
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}
