"use client";

import React, { useState } from "react";
import { Check, Info } from "lucide-react";

interface VerificationStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

const VERIFICATION_STEPS: readonly VerificationStepItem[] = [
  {
    stepNumber: "1",
    title: "Check activation status",
    description:
      "Use your confirmed order or account for the real status \u2014 pending, active or needs attention.",
  },
  {
    stepNumber: "2",
    title: "Make an ordinary call",
    description:
      "Call a normal, non\u2013emergency number. Never call 999 to test.",
  },
  {
    stepNumber: "3",
    title: "Check incoming & number",
    description:
      "Have someone call you to confirm incoming calls and your number.",
  },
  {
    stepNumber: "4",
    title: "Check essential devices",
    description:
      "A dial tone doesn't prove a care or alarm device works \u2014 have the supplier check.",
  },
] as const;

export default function TestYourPhoneTheRightWaySection() {
  const [checkedSteps, setCheckedSteps] = useState<string[]>([]);

  const toggleStep = (stepNumber: string) => {
    setCheckedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((item) => item !== stepNumber)
        : [...prev, stepNumber],
    );
  };

  return (
    <section
      id="verify"
      aria-label="Test your phone — the right way"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              VERIFY
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Test your phone &mdash; the right way
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Once it&apos;s set up, verify safely. A dial tone alone isn&apos;t
            proof, and a tick box isn&apos;t confirmation.
          </p>
        </div>

        {/* 4-Step Horizontal Verification Timeline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-5 mb-11">
          {VERIFICATION_STEPS.map((step, index) => {
            const isChecked = checkedSteps.includes(step.stepNumber);

            return (
              <div
                key={step.stepNumber}
                className="relative flex flex-col items-center text-center px-2"
              >
                {/* Connecting Horizontal Line on Desktop */}
                {index < VERIFICATION_STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-6 left-[calc(50%+30px)] w-[calc(100%-36px)] h-[1.5px] bg-[#CBD5E1]"
                    aria-hidden="true"
                  />
                )}

                {/* Numbered Navy Badge with Soft Cream Ring */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-[#073763] text-white font-extrabold text-sm flex items-center justify-center ring-[5px] ring-[#FEF4DC] mb-5 shadow-2xs">
                  {step.stepNumber}
                </div>

                {/* Step Title */}
                <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed max-w-[205px] mb-3.5">
                  {step.description}
                </p>

                {/* Optional Self-Check Tick Toggle */}
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => toggleStep(step.stepNumber)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                    isChecked
                      ? "bg-[#073763] text-white"
                      : "bg-white border border-gray-200/90 text-gray-500 hover:text-[#0E2F52] hover:border-gray-300"
                  }`}
                >
                  <span
                    className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                      isChecked
                        ? "border-white bg-[#073763]"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isChecked && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                  <span>{isChecked ? "Self-checked" : "Mark self-check"}</span>
                </button>
              </div>
            );
          })}
        </div>

        {/* Centered Handover Disclosure Card */}
        <div className="max-w-3xl mx-auto bg-[#F4F9FF] border border-gray-200/90 rounded-2xl px-6 py-5 flex items-start gap-4 shadow-2xs">
          <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4.5 h-4.5 stroke-[2]" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
              Handover: confirmed vs self&ndash;checked
            </h3>

            <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              Checks you tick here are your own report. Live activation is
              confirmed by our systems, not by a tick &mdash; your account or
              order shows the authoritative status.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
