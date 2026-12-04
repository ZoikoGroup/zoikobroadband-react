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

export default function FromAListOfSitesToABundleSection() {
  return (
    <section
      id="how-it-works"
      aria-label="From a list of sites to a bundle"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HOW IT WORKS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            From a list of sites to a bundle
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            An honest view of the stages. Each one is subject to review &mdash;
            nothing is scheduled or guaranteed up front.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto mb-12">
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-6 left-[10%] right-[10%] h-[1.5px] bg-[#D6E3F0]"
          />

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-4">
            {MULTI_SITE_STAGES.map((stage) => (
              <div
                key={stage.stepNumber}
                className="flex flex-col items-center text-center px-2"
              >
                <div className="w-12 h-12 rounded-full bg-[#073763] text-white font-extrabold text-sm flex items-center justify-center ring-4 ring-[#FBF3DC] mb-4 shrink-0">
                  {stage.stepNumber}
                </div>

                <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] mb-1.5 leading-snug">
                  {stage.title}
                </h3>

                <p className="text-[11px] sm:text-xs text-gray-500 leading-relaxed max-w-[170px]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-2 text-center text-[11px] sm:text-xs text-gray-500">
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
