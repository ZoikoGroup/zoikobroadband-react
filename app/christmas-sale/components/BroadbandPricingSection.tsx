"use client";

import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  DollarSign,
  Gauge,
  Home,
  Rocket,
  Wifi,
  Zap,
} from "lucide-react";

type ViewMode = "monthly" | "firstYear";
type ContractTerm = "12" | "24";

const PLANS = [
  {
    id: "entry-value",
    title: "Entry / Value",
    icon: Wifi,
    monthlyDiscounted: "$26.25",
    monthlyOriginal: "$35",
    firstYearTotal: "$367.50",
    firstYearOriginal: "$420",
    monthSevenNote: "$35/month from month 7",
    techTitle: "Part fibre (SOGEA) or verified entry tier",
    description: "Everyday browsing, email and HD streaming for smaller homes.",
    featured: false,
    badge: null,
  },
  {
    id: "everyday-fibre",
    title: "Everyday Fibre",
    icon: Home,
    monthlyDiscounted: "$41.25",
    monthlyOriginal: "$55",
    firstYearTotal: "$577.50",
    firstYearOriginal: "$660",
    monthSevenNote: "$55/month from month 7",
    techTitle: "Full or part fibre, depending on your address",
    description: "Streaming, video calls and home working for most households.",
    featured: true,
    badge: "Most households",
  },
  {
    id: "high-demand",
    title: "High Demand",
    icon: Zap,
    monthlyDiscounted: "$38.25",
    monthlyOriginal: "$51",
    firstYearTotal: "$535.50",
    firstYearOriginal: "$612",
    monthSevenNote: "$51/month from month 7",
    techTitle: "Full fibre (FTTP), where available",
    description:
      "Busy homes with lots of devices, 4K streaming and large uploads.",
    featured: false,
    badge: null,
  },
  {
    id: "gigabit-premium",
    title: "Gigabit / Premium",
    icon: Rocket,
    monthlyDiscounted: "$45.75",
    monthlyOriginal: "$61",
    firstYearTotal: "$640.50",
    firstYearOriginal: "$732",
    monthSevenNote: "$61/month from month 7",
    techTitle: "Full fibre (FTTP), where available",
    description: "The most headroom for heavy users and connected homes.",
    featured: false,
    badge: null,
  },
] as const;

const PLAN_DETAILS = [
  {
    label: "Speed",
    value: "Confirmed for your address",
    icon: Gauge,
  },
  {
    label: "Contract and price rises",
    value: "Shown before you order",
    icon: Calendar,
  },
  {
    label: "Upfront costs",
    value: "Shown before you order",
    icon: DollarSign,
  },
] as const;

export default function BroadbandPricingSection() {
  const [viewMode, setViewMode] = useState<ViewMode>("monthly");
  const [contractTerm, setContractTerm] = useState<ContractTerm>("12");

  return (
    <section
      className="relative w-full py-16 sm:py-20 lg:py-24"
      style={{
        background:
          "linear-gradient(180deg, #F2F8FD00 0%, #F2F8FD 25%, #F2F8FD 75%, #F2F8FD00 100%)",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Heading Area */}
        <div className="mx-auto max-w-[660px] text-center">
          <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0c2640] sm:text-[44px] lg:text-[48px]">
            Broadband plans for{" "}
            <span className="relative inline-block text-[#1b5485]">
              <span className="relative z-10">your home</span>
              <span
                className="absolute bottom-1 left-0 right-0 z-0 h-2.5 rounded-full bg-[#f7d894]"
                aria-hidden="true"
              />
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-[540px] text-sm leading-[1.6] text-[#55697e] sm:text-[15px]">
            Compare our four plans. Switch between the monthly price and the
            first-year cost of access charges. Billing is always monthly.
          </p>
        </div>

        {/* Toggle Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {/* View Toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#5c7084]">View</span>
            <div className="inline-flex items-center rounded-full border border-[#e3edf6] bg-white p-1 shadow-[0_8px_20px_-10px_rgba(12,38,64,0.14)]">
              <button
                type="button"
                onClick={() => setViewMode("monthly")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  viewMode === "monthly"
                    ? "bg-[#154c79] text-white shadow-sm"
                    : "text-[#4b5f73] hover:text-[#0c2640]"
                }`}
              >
                Monthly view
              </button>
              <button
                type="button"
                onClick={() => setViewMode("firstYear")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  viewMode === "firstYear"
                    ? "bg-[#154c79] text-white shadow-sm"
                    : "text-[#4b5f73] hover:text-[#0c2640]"
                }`}
              >
                First-year cost
              </button>
            </div>
          </div>

          {/* Contract Toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#5c7084]">Contract</span>
            <div className="inline-flex items-center rounded-full border border-[#e3edf6] bg-white p-1 shadow-[0_8px_20px_-10px_rgba(12,38,64,0.14)]">
              <button
                type="button"
                onClick={() => setContractTerm("12")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  contractTerm === "12"
                    ? "bg-[#154c79] text-white shadow-sm"
                    : "text-[#4b5f73] hover:text-[#0c2640]"
                }`}
              >
                12 months
              </button>
              <button
                type="button"
                onClick={() => setContractTerm("24")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  contractTerm === "24"
                    ? "bg-[#154c79] text-white shadow-sm"
                    : "text-[#4b5f73] hover:text-[#0c2640]"
                }`}
              >
                24 months
              </button>
            </div>
          </div>
        </div>

        {/* Christmas Offer Callout Strip */}
        <div className="mx-auto mt-8 max-w-[920px] rounded-2xl border border-[#f5e3be] bg-[#fef4e1] px-6 py-4 text-center">
          <span className="inline-flex items-center rounded-full bg-[#154c79] px-3.5 py-1 text-sm font-semibold text-white">
            Christmas offer
          </span>
          <p className="mt-2.5 text-sm text-[#3e5266]">
            <span className="font-bold text-[#0c2640]">
              25% off for your first 6 months
            </span>{" "}
            on selected eligible 12- or 24-month residential contracts. Ends 10
            January 2027, 23:59.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const displayPrice =
              viewMode === "monthly"
                ? plan.monthlyDiscounted
                : plan.firstYearTotal;
            const originalPrice =
              viewMode === "monthly"
                ? plan.monthlyOriginal
                : plan.firstYearOriginal;
            const priceUnit = viewMode === "monthly" ? "/month" : "/year";

            return (
              <div
                key={plan.id}
                className={`flex flex-col rounded-[24px] bg-white p-6 transition ${
                  plan.featured
                    ? "border-2 border-[#f5b43c] shadow-[0_20px_45px_-18px_rgba(245,180,60,0.3)]"
                    : "border border-[#e3edf6] shadow-[0_18px_40px_-20px_rgba(12,38,64,0.12)]"
                }`}
              >
                {/* Top Icon & Optional Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4fb] text-[#154c79]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  {plan.badge ? (
                    <span className="rounded-full bg-[#f5b43c] px-3 py-1 text-sm font-semibold text-[#0c2640]">
                      {plan.badge}
                    </span>
                  ) : null}
                </div>

                {/* Plan Title */}
                <h3 className="mt-5 text-[20px] font-bold text-[#0c2640]">
                  {plan.title}
                </h3>

                {/* Price */}
                <div className="mt-3">
                  <p className="text-[36px] font-bold leading-none tracking-[-0.02em] text-[#0c2640]">
                    {displayPrice}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-[#5c7084]">
                    <span>{priceUnit}</span>
                    <span className="line-through">{originalPrice}</span>
                    <span className="rounded-md bg-[#eaf3fb] px-2 py-0.5 text-sm font-medium text-[#164b75]">
                      Illustrative
                    </span>
                  </div>
                </div>

                {/* Discount Pill */}
                <div className="mt-4">
                  <span className="inline-flex rounded-lg bg-[#fef2d8] px-3 py-1 text-sm font-semibold text-[#8c5a00]">
                    25% off for your first 6 months
                  </span>
                </div>

                {/* Standard Price After Month 6 */}
                <div className="mt-3 text-sm leading-snug">
                  <p className="font-semibold text-[#0c2640]">
                    {plan.monthSevenNote} &middot;
                  </p>
                  <p className="text-[#5c7084]">
                    {contractTerm}-month contract
                  </p>
                </div>

                {/* Tech & Description */}
                <div className="mt-4 border-b border-[#edf2f7] pb-5">
                  <p className="text-sm font-bold leading-snug text-[#154c79]">
                    {plan.techTitle}
                  </p>
                  <p className="mt-2 text-sm leading-[1.55] text-[#5c7084]">
                    {plan.description}
                  </p>
                </div>

                {/* Plan Details List */}
                <div className="mt-5 flex flex-1 flex-col gap-3.5">
                  {PLAN_DETAILS.map((detail) => {
                    const DetailIcon = detail.icon;
                    return (
                      <div
                        key={detail.label}
                        className="flex items-start gap-2.5"
                      >
                        <DetailIcon
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1a5586]"
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-bold leading-tight text-[#0c2640]">
                            {detail.label}
                          </p>
                          <p className="mt-0.5 text-sm leading-tight text-[#5c7084]">
                            {detail.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* CTA Button */}
                <a
                  href="#"
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition ${
                    plan.featured
                      ? "bg-[#f5b43c] text-[#0c2640] hover:bg-[#e9a82f]"
                      : "bg-[#154c79] text-white hover:bg-[#103b5e]"
                  }`}
                >
                  Check Availability
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Footnote */}
        <p className="mx-auto mt-8 max-w-[780px] text-center text-sm leading-[1.6] text-[#5c7084]">
          Monthly broadband access charges shown. Activation, router and
          installation fees are separate and shown before you order, with any
          scheduled price rises.
        </p>
      </div>
    </section>
  );
}
