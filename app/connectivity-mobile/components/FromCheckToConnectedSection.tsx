import React from "react";

interface SetupStepCardItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

const SETUP_STEP_CARDS: readonly SetupStepCardItem[] = [
  {
    stepNumber: "1",
    title: "Check availability",
    description: "See what can be offered at your address, per service.",
  },
  {
    stepNumber: "2",
    title: "Choose your services",
    description: "Pick broadband, mobile and/or TV \u2014 only what suits you.",
  },
  {
    stepNumber: "3",
    title: "Confirm your order",
    description:
      "We confirm plans, prices (ex VAT) and terms before you commit.",
  },
] as const;

export default function FromCheckToConnectedSection() {
  return (
    <section
      aria-label="From check to connected"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              GETTING SET UP
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            From check to connected
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            A simple path. A date is only set once your order is confirmed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SETUP_STEP_CARDS.map((step) => (
            <div
              key={step.stepNumber}
              className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
            >
              <div>
                <div className="w-9 h-9 rounded-xl bg-[#073763] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center mb-5 shrink-0">
                  {step.stepNumber}
                </div>

                <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
