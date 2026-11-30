"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

type SafetyCheckChoice = "no-none-of-these" | "yes-or-not-sure";

interface SafetyChoiceOption {
  readonly id: SafetyCheckChoice;
  readonly label: string;
}

const SAFETY_CHOICE_OPTIONS: readonly SafetyChoiceOption[] = [
  {
    id: "no-none-of-these",
    label: "No \u2014 none of these",
  },
  {
    id: "yes-or-not-sure",
    label: "Yes, or I'm not sure",
  },
] as const;

const PREPARATION_CHECKLIST_ITEMS: readonly string[] = [
  "Keep a working backup such as a charged mobile phone nearby and check signal.",
  "Confirm your router and phone power sockets are accessible and switched on.",
  "Check which phone cable or handset adapter your equipment uses before unplugging anything.",
  "Never call 999 to test a line \u2014 verify using an ordinary call once confirmed.",
] as const;

export default function GetReadySafelySection() {
  const [selectedChoice, setSelectedChoice] =
    useState<SafetyCheckChoice | null>(null);

  return (
    <section
      id="prepare"
      aria-label="Get ready, safely"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-11">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PREPARE
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Get ready, safely
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            First a quick safety check &mdash; then your preparation checklist.
            If anything critical relies on the line, we&apos;ll hold the steps
            and route you to help.
          </p>
        </div>

        {/* Safety Check Question Card */}
        <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs">
          <h3 className="text-sm sm:text-base font-extrabold text-[#0E2F52] mb-1 leading-snug">
            Does anyone rely on this line for care or safety?
          </h3>

          <p className="text-xs text-gray-500 mb-5 leading-relaxed">
            For example a care alarm, telecare, medical alert, lift line or a
            payment device.
          </p>

          <div
            role="radiogroup"
            aria-label="Does anyone rely on this line for care or safety?"
            className="grid grid-cols-1 sm:grid-cols-2 gap-3.5"
          >
            {SAFETY_CHOICE_OPTIONS.map((option) => {
              const isSelected = selectedChoice === option.id;

              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => setSelectedChoice(option.id)}
                  className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#F0F5FA] border-[1.5px] border-[#073763]"
                      : "bg-white border border-gray-200/90 hover:border-gray-300"
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                      isSelected ? "border-[#073763]" : "border-slate-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#073763]" />
                    )}
                  </span>

                  <span className="text-xs sm:text-sm font-bold text-[#0E2F52] leading-snug">
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Hold & Assisted Review Path when "Yes, or I'm not sure" is chosen */}
          {selectedChoice === "yes-or-not-sure" && (
            <div
              role="alert"
              className="mt-5 bg-[#FDF4F2] border border-[#F3D1C8] rounded-xl p-4 sm:p-5 flex items-start gap-3.5"
            >
              <AlertTriangle className="w-4.5 h-4.5 text-[#991B1B] shrink-0 mt-0.5" />
              <div className="space-y-2 text-xs sm:text-[13px] text-[#7F1D1D] leading-relaxed">
                <p className="font-bold">
                  Setup steps held &mdash; arrange an assisted review first
                </p>
                <p>
                  Do not set up or disconnect the line until it has been
                  checked. Speak with your provider and device supplier so
                  safety and continuity are assessed before any change.
                </p>
                <div className="pt-0.5">
                  <Link
                    href="#assisted-review"
                    className="font-bold underline underline-offset-2 hover:text-[#5C1212]"
                  >
                    Go to assisted review help &rarr;
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* Preparation Checklist when "No — none of these" is chosen */}
          {selectedChoice === "no-none-of-these" && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 bg-[#F8FAFC] border border-gray-200/90 rounded-xl p-4 sm:p-5 space-y-3"
            >
              <div className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Preparation checklist
              </div>
              <ul className="space-y-2">
                {PREPARATION_CHECKLIST_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-[13px] text-gray-600 leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0A3A66] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <a
                  href="#identify-kit"
                  className="inline-block text-xs font-bold text-[#073763] hover:underline underline-offset-2"
                >
                  Next: Identify your kit &rarr;
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
