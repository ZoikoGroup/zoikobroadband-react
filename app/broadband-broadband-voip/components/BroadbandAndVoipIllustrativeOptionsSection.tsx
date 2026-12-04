"use client";

import React from "react";
import Link from "next/link";
import { Info } from "lucide-react";

interface SpecRow {
  readonly label: string;
  readonly value: string;
}

interface ConnectivityPlanCardItem {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly price: string;
  readonly priceSuffix: string;
  readonly termNote: string;
  readonly specs: readonly SpecRow[];
  readonly ctaLabel: string;
  readonly href: string;
}

interface VoipPlanCardItem {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly headlineValue: string;
  readonly termNote: string;
  readonly specs: readonly SpecRow[];
  readonly ctaLabel: string;
}

const CONNECTIVITY_PLANS: readonly ConnectivityPlanCardItem[] = [
  {
    id: "business-full-fibre",
    badge: "Full Fibre (FTTP)",
    title: "Business Full Fibre",
    description: "Fibre to your premises, where available.",
    price: "\u00A335",
    priceSuffix: "/mo ex VAT",
    termNote: "24-month \u00B7 ex VAT \u00B7 sample",
    specs: [
      { label: "Download (est.)", value: "300 Mbps (est.)" },
      { label: "Setup", value: "\u00A30" },
    ],
    ctaLabel: "Check availability first",
    href: "#check-availability",
  },
  {
    id: "business-part-fibre",
    badge: "Part Fibre (SOGEA)",
    title: "Business Part Fibre",
    description: "A dependable option where full fibre isn't yet available.",
    price: "\u00A330",
    priceSuffix: "/mo ex VAT",
    termNote: "24-month \u00B7 ex VAT \u00B7 sample",
    specs: [
      { label: "Download (est.)", value: "Up to 55 Mbps (est.)" },
      { label: "Setup", value: "\u00A30" },
    ],
    ctaLabel: "Check availability first",
    href: "#check-availability",
  },
] as const;

const VOIP_PLANS: readonly VoipPlanCardItem[] = [
  {
    id: "business-voip-essential",
    badge: "Business voice",
    title: "Business VoIP \u2014 Essential",
    description: "Core business calling for smaller teams.",
    headlineValue: "Scoped per user",
    termNote: "ex VAT \u00B7 sized with a specialist",
    specs: [
      { label: "Your numbers", value: "Keep numbers (porting check)" },
      { label: "Devices", value: "Desk phone or app \u00B7 per user" },
      { label: "Concurrent calls", value: "Sized to your team" },
    ],
    ctaLabel: "Discuss voice",
  },
  {
    id: "business-voip-plus",
    badge: "Business voice",
    title: "Business VoIP \u2014 Plus",
    description: "More features and concurrent calls, where needed.",
    headlineValue: "Scoped per user",
    termNote: "ex VAT \u00B7 sized with a specialist",
    specs: [
      { label: "Your numbers", value: "Keep numbers (porting check)" },
      { label: "Devices", value: "Desk phone or app \u00B7 per user" },
      { label: "Concurrent calls", value: "Sized to your team" },
    ],
    ctaLabel: "Discuss voice",
  },
] as const;

export default function BroadbandAndVoipIllustrativeOptionsSection() {
  return (
    <section
      id="your-options"
      aria-label="Illustrative connectivity and business voice options"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="bg-[#FFFDF5] border border-[#F5D061] rounded-2xl px-5 py-3.5 sm:px-6 sm:py-4 flex items-start gap-3 mb-10">
          <Info className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5 stroke-[2.2]" />
          <p className="text-xs sm:text-[13px] text-[#78350F] leading-relaxed">
            <span className="font-extrabold text-[#0E2F52]">
              Illustrative example.
            </span>{" "}
            These sample options show how connectivity and business voice are
            presented. Check your address above to see what can actually be
            offered, with prices (ex VAT) confirmed per service.
          </p>
        </div>

        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0E2F52] leading-snug">
              Connectivity
            </h2>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5">
              Your business broadband &mdash; availability and speed depend on
              your premises.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {CONNECTIVITY_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0F766E] mb-2.5">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#10B981]"
                    />
                    <span>{plan.badge}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52] leading-snug">
                    {plan.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1 leading-relaxed min-h-[34px]">
                    {plan.description}
                  </p>

                  <div className="mt-5 pb-4 border-b border-gray-100">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-2xl sm:text-3xl font-extrabold text-[#0E2F52] tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-[11px] text-gray-500 font-medium">
                        {plan.priceSuffix}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">
                      {plan.termNote}
                    </p>
                  </div>

                  <dl className="divide-y divide-gray-100 py-2">
                    {plan.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <dt className="text-gray-500">{spec.label}</dt>
                        <dd className="font-bold text-[#0E2F52] text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-4">
                  <Link
                    href={plan.href}
                    className="w-full inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors"
                  >
                    {plan.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-10">
          <div className="mb-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[#0E2F52] leading-snug">
              Business voice (VoIP)
            </h2>
            <p className="text-xs sm:text-[13px] text-gray-500 mt-0.5">
              Business calling over your broadband &mdash; sized to your team
              and confirmed per site.
            </p>
          </div>

          <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {VOIP_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#B45309] mb-2.5">
                    <span
                      aria-hidden="true"
                      className="w-2 h-2 rounded-full bg-[#F59E0B]"
                    />
                    <span>{plan.badge}</span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-[#0E2F52] leading-snug">
                    {plan.title}
                  </h3>

                  <p className="text-xs text-gray-500 mt-1 leading-relaxed min-h-[34px]">
                    {plan.description}
                  </p>

                  <div className="mt-5 pb-4 border-b border-gray-100">
                    <div className="text-xl sm:text-2xl font-extrabold text-[#0E2F52] tracking-tight leading-snug">
                      {plan.headlineValue}
                    </div>
                    <p className="text-[11px] text-gray-400 mt-1">
                      {plan.termNote}
                    </p>
                  </div>

                  <dl className="divide-y divide-gray-100 py-2">
                    {plan.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="py-2.5 flex items-center justify-between gap-3 text-xs"
                      >
                        <dt className="text-gray-500">{spec.label}</dt>
                        <dd className="font-bold text-[#0E2F52] text-right">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="pt-4">
                  <Link
                    href="/request-a-tailored-quote"
                    className="w-full inline-flex items-center justify-center bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs py-3 px-4 rounded-xl transition-colors"
                  >
                    {plan.ctaLabel}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-[11px] sm:text-xs text-gray-500 leading-relaxed">
          Each service is priced separately. We don&apos;t show a combined
          &ldquo;bundle saving&rdquo; &mdash; any pricing and terms are
          confirmed before you order.
        </p>
      </div>
    </section>
  );
}
