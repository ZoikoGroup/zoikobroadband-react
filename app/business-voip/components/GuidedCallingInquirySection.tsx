"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

interface InquiryOptionItem {
  readonly id: string;
  readonly label: string;
  readonly subtitle?: string;
}

interface InquiryStepConfig {
  readonly stepNumber: number;
  readonly question: string;
  readonly helperText: string;
  readonly options: readonly InquiryOptionItem[];
}

const INQUIRY_STEPS: readonly InquiryStepConfig[] = [
  {
    stepNumber: 1,
    question: "What brings you to digital voice?",
    helperText: "Pick the closest reason. \u201cNot sure\u201d is fine.",
    options: [
      {
        id: "replace-old-phone-line",
        label: "Replace an old phone line",
        subtitle: "Analogue/ISDN being retired",
      },
      {
        id: "add-lines-or-users",
        label: "Add lines or users",
        subtitle: "Growing team or new site",
      },
      {
        id: "better-call-handling",
        label: "Better call handling",
        subtitle: "Routing, voicemail, mobile app",
      },
      {
        id: "connect-multiple-sites",
        label: "Connect multiple sites",
      },
      {
        id: "not-sure-yet",
        label: "Not sure yet",
      },
    ],
  },
  {
    stepNumber: 2,
    question: "How would you like to connect?",
    helperText:
      "These are illustrative starting points \u2014 a specialist confirms what fits.",
    options: [
      {
        id: "hosted-voip-concept",
        label: "Hosted VoIP concept",
        subtitle: "Cloud-hosted calling for desk or app users",
      },
      {
        id: "sip-connectivity-concept",
        label: "SIP connectivity concept",
        subtitle: "Digital lines alongside an existing PBX",
      },
      {
        id: "assisted-bespoke-review",
        label: "Assisted / bespoke design",
        subtitle: "Multi-site, complex routing or specialist setup",
      },
      {
        id: "not-sure-connect",
        label: "Not sure yet",
      },
    ],
  },
  {
    stepNumber: 3,
    question: "What best describes your users, numbers and devices?",
    helperText:
      "A rough picture is enough \u2014 we size around real calling and number checks.",
    options: [
      {
        id: "small-team-keep-number",
        label: "Small team keeping main number",
        subtitle: "Desk phones, softphones or mobile app",
      },
      {
        id: "growing-team-extra-numbers",
        label: "Growing team or extra numbers",
        subtitle: "Multiple users, hunt groups or concurrent calls",
      },
      {
        id: "existing-handsets-pbx",
        label: "Existing handsets or PBX equipment",
        subtitle: "Compatibility checked before anything is proposed",
      },
      {
        id: "not-sure-numbers-devices",
        label: "Not sure yet",
      },
    ],
  },
  {
    stepNumber: 4,
    question: "How do you plan for connectivity and continuity?",
    helperText:
      "We flag connection and outage considerations without assuming automatic backup.",
    options: [
      {
        id: "standard-broadband-plan",
        label: "Standard business broadband",
        subtitle: "Upload quality and network readiness to check",
      },
      {
        id: "mobile-voicemail-failover",
        label: "Mobile or voicemail continuity",
        subtitle: "Discuss realistic fallback options for outages",
      },
      {
        id: "multi-site-resilience",
        label: "Multi-site or higher resilience needs",
        subtitle: "Reviewed with a specialist during planning",
      },
      {
        id: "not-sure-resilience",
        label: "Not sure yet",
      },
    ],
  },
  {
    stepNumber: 5,
    question: "Do any essential devices or emergency locations apply?",
    helperText:
      "Nothing critical is migrated without a safety check and specialist review.",
    options: [
      {
        id: "critical-line-devices",
        label: "Lifts, alarms, payment, entry or telecare",
        subtitle: "Hold line changes until safety-checked",
      },
      {
        id: "remote-moving-emergency-address",
        label: "Remote or moving users needing location check",
        subtitle: "Confirm 999/112 address details before go-live",
      },
      {
        id: "no-critical-devices-known",
        label: "No critical line dependencies known",
        subtitle: "Still verified during discovery and check",
      },
      {
        id: "not-sure-safety",
        label: "Not sure yet",
      },
    ],
  },
  {
    stepNumber: 6,
    question: "How would you like our team to follow up?",
    helperText:
      "Consultative follow-up only \u2014 no order, port or billing is triggered.",
    options: [
      {
        id: "specialist-callback",
        label: "Specialist callback",
        subtitle: "Walk through discovery and safety checks",
      },
      {
        id: "written-summary-next-steps",
        label: "Written summary & checklist",
        subtitle: "Review compatibility and readiness points",
      },
      {
        id: "assisted-safety-review",
        label: "Assisted safety & dependency review",
        subtitle: "Prioritise essential devices or number porting",
      },
      {
        id: "not-sure-followup",
        label: "Not sure yet",
      },
    ],
  },
] as const;

export default function GuidedCallingInquirySection() {
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submittedReference, setSubmittedReference] = useState<string | null>(
    null,
  );

  const totalSteps = INQUIRY_STEPS.length;
  const currentStep = INQUIRY_STEPS[currentStepIndex];
  const selectedOptionId = answers[currentStep.stepNumber] ?? null;

  const progressPercentage = Math.round(
    ((currentStepIndex + 1) / totalSteps) * 100,
  );

  const handleSelectOption = (optionId: string) => {
    setSubmittedReference(null);
    setAnswers((prev) => ({
      ...prev,
      [currentStep.stepNumber]: optionId,
    }));
  };

  const handleContinue = () => {
    if (!selectedOptionId) return;

    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setSubmittedReference("VOIP-INQ-CONSULTATIVE");
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setSubmittedReference(null);
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  const handleStartOver = () => {
    setCurrentStepIndex(0);
    setAnswers({});
    setSubmittedReference(null);
  };

  const getSelectedOptionLabel = (stepNumber: number): string => {
    const stepConfig = INQUIRY_STEPS.find((s) => s.stepNumber === stepNumber);
    const optionId = answers[stepNumber];
    const matched = stepConfig?.options.find((opt) => opt.id === optionId);
    return matched ? matched.label : "Not answered";
  };

  return (
    <section
      id="guided-inquiry"
      aria-label="Guided calling inquiry"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              GUIDED INQUIRY
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Tell us about your calling, step by step
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            A short, no-obligation inquiry. Nothing here places an order or
            ports a number &mdash; at the end you&apos;ll get a reference and
            our team will follow up. You can go back and edit any answer.
          </p>
        </div>

        {/* Stepper Card */}
        <div className="bg-white border border-gray-200/90 rounded-2xl shadow-sm overflow-hidden">
          {/* Top Progress Bar Row */}
          <div className="px-6 py-4 sm:px-8 border-b border-gray-100 flex items-center justify-between gap-6">
            <span className="text-xs sm:text-[13px] font-extrabold text-[#0E2F52] shrink-0">
              Step {currentStep.stepNumber} of {totalSteps}
            </span>

            <div
              className="flex-1 max-w-md h-1.5 bg-gray-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPercentage}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Inquiry progress: step ${currentStep.stepNumber} of ${totalSteps}`}
            >
              <div
                className="h-full bg-[#F5B82E] rounded-full transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>

          {/* Main Question & Options Body */}
          <div className="p-6 sm:p-8">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0E2F52] mb-1.5 leading-snug">
              {currentStep.question}
            </h3>

            <p className="text-xs sm:text-[13px] text-gray-500 mb-6">
              {currentStep.helperText}
            </p>

            {/* 2-Column Radio Option Cards */}
            <div
              role="radiogroup"
              aria-label={currentStep.question}
              className="grid grid-cols-1 md:grid-cols-2 gap-3.5"
            >
              {currentStep.options.map((option) => {
                const isChecked = selectedOptionId === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isChecked}
                    onClick={() => handleSelectOption(option.id)}
                    className={`w-full rounded-xl px-4 py-3.5 text-left flex items-center gap-3.5 transition-all cursor-pointer ${
                      isChecked
                        ? "bg-[#F8FAFC] border-[1.5px] border-[#073763] shadow-2xs"
                        : "bg-white border border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <span
                      className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isChecked
                          ? "border-[5px] border-[#073763] bg-white"
                          : "border border-gray-300 bg-white"
                      }`}
                      aria-hidden="true"
                    />

                    <div className="min-w-0">
                      <div className="font-bold text-xs sm:text-[13px] text-[#0E2F52] leading-snug">
                        {option.label}
                      </div>

                      {option.subtitle && (
                        <div className="text-[11px] sm:text-xs text-gray-500 mt-0.5 leading-snug">
                          {option.subtitle}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Consultative Summary When Completed */}
            {submittedReference && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 bg-[#F8FAFC] border border-gray-200/90 rounded-2xl p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                    <span className="w-5 h-5 rounded-full bg-[#073763] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>
                      Consultative inquiry notes ready (Ref:{" "}
                      {submittedReference})
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  No order, port or billing has been placed. Our team uses these
                  notes as a starting point for discovery and safety checks:
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-700 pt-1">
                  {INQUIRY_STEPS.map((step) => (
                    <li
                      key={step.stepNumber}
                      className="bg-white border border-gray-200/80 rounded-lg px-3 py-2"
                    >
                      <span className="font-semibold text-gray-500 block text-[11px]">
                        Step {step.stepNumber}
                      </span>
                      <span className="font-bold text-[#0E2F52]">
                        {getSelectedOptionLabel(step.stepNumber)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom Action Footer */}
          <div className="px-6 py-4 sm:px-8 border-t border-gray-100 flex items-center justify-between gap-4 bg-white">
            <div className="flex items-center gap-4">
              {currentStepIndex > 0 && (
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-600 hover:text-[#0E2F52] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleStartOver}
                className="text-xs font-semibold text-gray-600 hover:text-[#0E2F52] transition-colors cursor-pointer"
              >
                Start over
              </button>
            </div>

            <button
              type="button"
              onClick={handleContinue}
              disabled={!selectedOptionId}
              className={`inline-flex items-center justify-center gap-2 font-bold text-xs sm:text-[13px] px-5 py-2.5 rounded-lg transition-colors ${
                selectedOptionId
                  ? "bg-[#073763] hover:bg-[#0E2F52] text-white cursor-pointer shadow-2xs"
                  : "bg-[#073763]/65 text-white/85 cursor-not-allowed"
              }`}
            >
              <span>
                {currentStepIndex === totalSteps - 1
                  ? "Review inquiry notes"
                  : "Continue"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
