import React from "react";

interface MigrationStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

const CLOUD_PHONE_MIGRATION_STEPS: readonly MigrationStepItem[] = [
  {
    stepNumber: "1",
    title: "Survey",
    description: "We review your team, calls, numbers and devices.",
  },
  {
    stepNumber: "2",
    title: "Configure",
    description: "We set the system up to match how you work.",
  },
  {
    stepNumber: "3",
    title: "Port",
    description: "Numbers are moved with a proper porting check.",
  },
  {
    stepNumber: "4",
    title: "Test",
    description: "Calls and any critical devices are checked.",
  },
  {
    stepNumber: "5",
    title: "Go live",
    description: "Only after a go/no-go review with you.",
  },
] as const;

export default function HowAMoveToCloudPhonesRunsSection() {
  return (
    <section
      id="migration"
      aria-label="How a move to cloud phones runs"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8 border-b border-gray-100"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              MIGRATION
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How a move to cloud phones runs
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            A clear, staged plan. Each stage is confirmed with you &mdash;
            nothing is scheduled or ported until it&apos;s agreed.
          </p>
        </div>

        {/* 5-Step Horizontal Process Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
          {CLOUD_PHONE_MIGRATION_STEPS.map((step, index) => (
            <div
              key={step.stepNumber}
              className="relative flex flex-col items-center text-center px-2"
            >
              {/* Connecting Horizontal Line on Desktop */}
              {index < CLOUD_PHONE_MIGRATION_STEPS.length - 1 && (
                <div
                  className="hidden lg:block absolute top-6 left-[calc(50%+32px)] w-[calc(100%-36px)] h-[1.5px] bg-[#CBD5E1]"
                  aria-hidden="true"
                />
              )}

              {/* Numbered Navy Badge with Soft Cream Ring */}
              <div className="relative z-10 w-12 h-12 rounded-full bg-[#073763] text-white font-extrabold text-sm flex items-center justify-center ring-[5px] ring-[#FEF7E6] mb-5 shadow-2xs">
                {step.stepNumber}
              </div>

              {/* Step Title */}
              <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                {step.title}
              </h3>

              {/* Step Description */}
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed max-w-[185px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
