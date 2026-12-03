"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  Film,
  Globe,
  Info,
  Monitor,
  Smartphone,
  Star,
  Trophy,
  Tv,
  Wifi,
} from "lucide-react";

interface PlanSpecRow {
  readonly label: string;
  readonly value: string;
}

interface BroadbandPlanCardItem {
  readonly id: string;
  readonly badgeText: string;
  readonly title: string;
  readonly subtitle: string;
  readonly price: string;
  readonly termFootnote: string;
  readonly specs: readonly PlanSpecRow[];
}

interface MobilePlanCardItem {
  readonly id: string;
  readonly badgeText: string;
  readonly title: string;
  readonly subtitle: string;
  readonly price: string;
  readonly termFootnote: string;
  readonly specs: readonly PlanSpecRow[];
}

interface TvDeliveryCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly confirmationNote: string;
}

interface TvCategoryChipItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly label: string;
}

const BROADBAND_SAMPLE_PLANS: readonly BroadbandPlanCardItem[] = [
  {
    id: "full-fibre",
    badgeText: "Full Fibre (FTTP)",
    title: "Full Fibre",
    subtitle: "Fibre to your home, where available.",
    price: "£30",
    termFootnote: "24-month · incl. VAT · sample",
    specs: [
      { label: "Download (est.)", value: "300 Mbps (est.)" },
      { label: "Setup", value: "£0" },
    ],
  },
  {
    id: "part-fibre",
    badgeText: "Part Fibre (SOGEA)",
    title: "Part Fibre",
    subtitle: "A dependable option where full fibre isn't yet available.",
    price: "£26",
    termFootnote: "24-month · incl. VAT · sample",
    specs: [
      { label: "Download (est.)", value: "Up to 55 Mbps (est.)" },
      { label: "Setup", value: "£0" },
    ],
  },
] as const;

const MOBILE_SAMPLE_PLANS: readonly MobilePlanCardItem[] = [
  {
    id: "mobile-sim-essential",
    badgeText: "Mobile",
    title: "Mobile SIM \u2014 Essential",
    subtitle: "Everyday data and UK calls.",
    price: "£10",
    termFootnote: "Monthly · incl. VAT · sample",
    specs: [
      { label: "Data", value: "Illustrative allowance" },
      { label: "Type", value: "SIM or eSIM" },
      { label: "Coverage", value: "Subject to area" },
    ],
  },
  {
    id: "mobile-sim-plus",
    badgeText: "Mobile",
    title: "Mobile SIM \u2014 Plus",
    subtitle: "More data for heavier use.",
    price: "£15",
    termFootnote: "Monthly · incl. VAT · sample",
    specs: [
      { label: "Data", value: "Illustrative allowance" },
      { label: "Type", value: "SIM or eSIM" },
      { label: "Coverage", value: "Subject to area" },
    ],
  },
] as const;

const TV_DELIVERY_OPTIONS: readonly TvDeliveryCardItem[] = [
  {
    id: "over-your-internet",
    icon: Wifi,
    title: "Over your internet",
    description:
      "Stream on supported devices \u2014 depends on your broadband.",
    confirmationNote:
      "Streaming quality and simultaneous viewing depend on your confirmed broadband speed and supported devices.",
  },
  {
    id: "via-an-app",
    icon: Smartphone,
    title: "Via an app",
    description: "Watch on a phone, tablet or smart TV app, where supported.",
    confirmationNote:
      "Supported smart TV models, mobile operating systems and sign-in limits are confirmed before you order.",
  },
  {
    id: "with-a-box",
    icon: Tv,
    title: "With a box",
    description: "A set-top box, where offered for your setup.",
    confirmationNote:
      "Set-top box availability, connection requirements and any hardware or setup terms are confirmed for your address.",
  },
] as const;

const TV_CONTENT_CATEGORIES: readonly TvCategoryChipItem[] = [
  { id: "entertainment", icon: Monitor, label: "Entertainment" },
  { id: "news", icon: Globe, label: "News" },
  { id: "sport", icon: Trophy, label: "Sport" },
  { id: "kids", icon: Star, label: "Kids" },
  { id: "movies", icon: Film, label: "Movies" },
] as const;

export default function BroadbandMobileAndTvOptionsSection() {
  const [selectedMobileIds, setSelectedMobileIds] = useState<string[]>([]);
  const [selectedTvDeliveryId, setSelectedTvDeliveryId] = useState<
    string | null
  >(null);

  const toggleMobileSelection = (planId: string) => {
    setSelectedMobileIds((prev) =>
      prev.includes(planId)
        ? prev.filter((id) => id !== planId)
        : [...prev, planId],
    );
  };

  const activeTvDelivery = TV_DELIVERY_OPTIONS.find(
    (item) => item.id === selectedTvDeliveryId,
  );

  return (
    <section
      id="explore-options"
      aria-label="Broadband, mobile and TV illustrative options"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        {/* Top Amber-Accented Illustrative Example Banner */}
        <div className="bg-[#FFFDF5] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-4.5 mb-12 flex items-start gap-3.5">
          <div className="w-8 h-8 rounded-lg bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4 h-4 stroke-[2.2]" />
          </div>

          <p className="text-xs sm:text-[13px] text-[#78350F] leading-relaxed">
            <strong className="font-extrabold text-[#0E2F52]">
              Illustrative example.
            </strong>{" "}
            These sample options show how broadband, mobile and TV are
            presented. Check your address above to see what can actually be
            offered, with prices (incl VAT) confirmed per service.
          </p>
        </div>

        {/* 1. Broadband Sub-Section */}
        <div className="mb-14">
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0E2F52] leading-snug">
              Broadband
            </h2>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5">
              Your home connection &mdash; availability and speed depend on your
              address.
            </p>
          </div>

          <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
            {BROADBAND_SAMPLE_PLANS.map((plan) => (
              <article
                key={plan.id}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  {/* Green Status Badge */}
                  <div className="flex items-center gap-2 text-[11px] font-bold text-[#15803D] mb-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] shrink-0" />
                    <span>{plan.badgeText}</span>
                  </div>

                  {/* Plan Title & Subtitle */}
                  <h3 className="text-base sm:text-[17px] font-extrabold text-[#0E2F52] leading-snug">
                    {plan.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 min-h-[34px] leading-relaxed">
                    {plan.subtitle}
                  </p>

                  {/* Price & Sample Footnote */}
                  <div className="mt-5 pb-4 border-b border-gray-100">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl sm:text-[26px] font-extrabold text-[#0E2F52] tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">
                        /mo incl. VAT
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-400 mt-1">
                      {plan.termFootnote}
                    </div>
                  </div>

                  {/* Spec Rows */}
                  <dl className="py-4 space-y-2.5 text-xs">
                    {plan.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="flex items-center justify-between gap-3"
                      >
                        <dt className="text-gray-500">{spec.label}</dt>
                        <dd className="font-bold text-[#0E2F52] text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Check Availability CTA */}
                <Link
                  href="#check-availability"
                  className="mt-2 w-full inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-colors"
                >
                  Check availability first
                </Link>
              </article>
            ))}
          </div>
        </div>

        {/* 2. Mobile Sub-Section */}
        <div className="mb-14">
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0E2F52] leading-snug">
              Mobile
            </h2>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5">
              A SIM or eSIM &mdash; subject to mobile coverage in your area.
            </p>
          </div>

          <div className="max-w-2xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-5">
            {MOBILE_SAMPLE_PLANS.map((plan) => {
              const isAdded = selectedMobileIds.includes(plan.id);

              return (
                <article
                  key={plan.id}
                  className={`bg-white rounded-2xl p-6 flex flex-col justify-between transition-all ${
                    isAdded
                      ? "border-[1.5px] border-[#073763] shadow-sm"
                      : "border border-gray-200/90 shadow-2xs"
                  }`}
                >
                  <div>
                    {/* Amber Status Badge */}
                    <div className="flex items-center gap-2 text-[11px] font-bold text-[#B45309] mb-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                      <span>{plan.badgeText}</span>
                    </div>

                    {/* Plan Title & Subtitle */}
                    <h3 className="text-base sm:text-[17px] font-extrabold text-[#0E2F52] leading-snug">
                      {plan.title}
                    </h3>
                    <p className="text-xs text-gray-500 mt-1 min-h-[24px] leading-relaxed">
                      {plan.subtitle}
                    </p>

                    {/* Price & Sample Footnote */}
                    <div className="mt-5 pb-4 border-b border-gray-100">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl sm:text-[26px] font-extrabold text-[#0E2F52] tracking-tight">
                          {plan.price}
                        </span>
                        <span className="text-xs text-gray-500 font-medium">
                          /mo incl. VAT
                        </span>
                      </div>
                      <div className="text-[11px] text-gray-400 mt-1">
                        {plan.termFootnote}
                      </div>
                    </div>

                    {/* Spec Rows */}
                    <dl className="py-4 space-y-2.5 text-xs">
                      {plan.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="flex items-center justify-between gap-3"
                        >
                          <dt className="text-gray-500">{spec.label}</dt>
                          <dd className="font-bold text-[#0E2F52] text-right">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  {/* Interactive Add Mobile Button */}
                  <button
                    type="button"
                    aria-pressed={isAdded}
                    onClick={() => toggleMobileSelection(plan.id)}
                    className={`mt-2 w-full inline-flex items-center justify-center gap-1.5 font-bold text-xs py-2.5 px-4 rounded-lg transition-colors cursor-pointer ${
                      isAdded
                        ? "bg-[#0E2F52] text-white"
                        : "bg-[#073763] hover:bg-[#0E2F52] text-white"
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Added to shortlist</span>
                      </>
                    ) : (
                      <span>Add mobile</span>
                    )}
                  </button>
                </article>
              );
            })}
          </div>

          {selectedMobileIds.length > 0 && (
            <div
              role="status"
              aria-live="polite"
              className="max-w-2xl mx-auto mt-4 bg-white border border-gray-200/90 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-gray-600"
            >
              <span>
                <strong className="font-bold text-[#0E2F52]">
                  {selectedMobileIds.length}{" "}
                  {selectedMobileIds.length === 1
                    ? "sample mobile option"
                    : "sample mobile options"}{" "}
                  shortlisted
                </strong>{" "}
                &mdash; not an order; coverage and pricing are confirmed
                separately.
              </span>

              <a
                href="#check-availability"
                className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
              >
                Check address &rarr;
              </a>
            </div>
          )}
        </div>

        {/* 3. TV Sub-Section */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0E2F52] leading-snug">
              TV
            </h2>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5">
              Delivered over the internet, via an app or a box, where available.
              Channels and categories are confirmed before you order.
            </p>
          </div>

          {/* 3-Column TV Delivery Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
            {TV_DELIVERY_OPTIONS.map((option) => {
              const IconComponent = option.icon;
              const isSelected = selectedTvDeliveryId === option.id;

              return (
                <div
                  key={option.id}
                  onClick={() =>
                    setSelectedTvDeliveryId((prev) =>
                      prev === option.id ? null : option.id,
                    )
                  }
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedTvDeliveryId((prev) =>
                        prev === option.id ? null : option.id,
                      );
                    }
                  }}
                  className={`bg-white rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer ${
                    isSelected
                      ? "border-[1.5px] border-[#073763] shadow-sm"
                      : "border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                  }`}
                >
                  <div>
                    <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-4 shrink-0">
                      <IconComponent className="w-4 h-4 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-[15px] text-[#0E2F52] mb-1.5 leading-snug">
                      {option.title}
                    </h3>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {activeTvDelivery && (
            <div
              role="status"
              aria-live="polite"
              className="mb-7 bg-white border border-gray-200/90 rounded-2xl px-5 py-3.5 text-xs text-gray-600"
            >
              <strong className="font-bold text-[#0E2F52]">
                {activeTvDelivery.title}:
              </strong>{" "}
              {activeTvDelivery.confirmationNote}
            </div>
          )}

          {/* Example Content Categories Row */}
          <div>
            <p className="text-xs text-gray-600 mb-3">
              <strong className="font-extrabold text-[#0E2F52]">
                Example content categories
              </strong>{" "}
              <span className="text-gray-500">
                (illustrative &mdash; your exact channels are confirmed before
                you order)
              </span>
            </p>

            <div className="flex flex-wrap items-center gap-2.5 mb-3.5">
              {TV_CONTENT_CATEGORIES.map((category) => {
                const CategoryIcon = category.icon;

                return (
                  <span
                    key={category.id}
                    className="inline-flex items-center gap-2 bg-white border border-gray-200/90 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#0E2F52] shadow-2xs"
                  >
                    <CategoryIcon className="w-3.5 h-3.5 text-[#0A3A66] stroke-[2]" />
                    <span>{category.label}</span>
                  </span>
                );
              })}
            </div>

            <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed">
              We don&apos;t name a TV partner or specific channels here.
              Availability, channels, any add-ons and rights are confirmed for
              your address before you order.
            </p>
          </div>
        </div>

        {/* Bottom Centered Pricing Disclosure Footnote */}
        <p className="text-center text-[11px] sm:text-xs text-gray-500 pt-2">
          Each service is priced separately. We don&apos;t show a combined
          &ldquo;bundle saving&rdquo; &mdash; any pricing and terms are
          confirmed before you order.
        </p>
      </div>
    </section>
  );
}
