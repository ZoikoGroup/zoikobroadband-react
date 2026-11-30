import React from "react";
import { Info } from "lucide-react";

interface MultiSiteStageItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

const MULTI_SITE_STAGES: readonly MultiSiteStageItem[] = [
  {
    stepNumber: "1",
    title: "Discover",
    description: "You list your sites and what each one needs.",
  },
  {
    stepNumber: "2",
    title: "Check",
    description: "We check availability at each premises, separately.",
  },
  {
    stepNumber: "3",
    title: "Design routing",
    description: "We propose how calls route across your sites.",
  },
  {
    stepNumber: "4",
    title: "Quote",
    description: "You get costs, per site, set out clearly.",
  },
  {
    stepNumber: "5",
    title: "Plan rollout",
    description: "We agree an order and a realistic rollout.",
  },
] as const;

export default function FromListOfSitesToPhonePlanSection() {
  return (
    <section
      id="how-it-works"
      aria-label="From a list of sites to a phone plan"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8 border-b border-gray-200/70"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HOW IT WORKS
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            From a list of sites to a phone plan
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            An honest view of the stages. Each one is subject to review &mdash;
            nothing is scheduled or guaranteed up front.
          </p>
        </div>

        {/* 5-Step Horizontal Process Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
          {MULTI_SITE_STAGES.map((stage, index) => (
            <div
              key={stage.stepNumber}
              className="relative flex flex-col items-center text-center px-2"
            >
              {/* Connecting Horizontal Line on Desktop */}
              {index < MULTI_SITE_STAGES.length - 1 && (
                <div
                  className="hidden lg:block absolute top-6 left-[calc(50%+32px)] w-[calc(100%-36px)] h-[1.5px] bg-[#CBD5E1]"
                  aria-hidden="true"
                />
              )}

              {/* Numbered Navy Badge with Soft Cream Ring */}
              <div className="relative z-10 w-12 h-12 rounded-full bg-[#073763] text-white font-extrabold text-sm flex items-center justify-center ring-[5px] ring-[#FEF4DC] mb-5 shadow-2xs">
                {stage.stepNumber}
              </div>

              {/* Stage Title */}
              <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                {stage.title}
              </h3>

              {/* Stage Description */}
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed max-w-[185px]">
                {stage.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Disclosure Note */}
        <div className="mt-12 flex items-center justify-center gap-2 text-xs text-gray-500 text-center">
          <Info className="w-3.5 h-3.5 text-[#D97706] shrink-0" />
          <span>
            Every stage is subject to review &mdash; nothing is scheduled,
            priced or guaranteed until it&apos;s confirmed.
          </span>
        </div>
      </div>
    </section>
  );
}
