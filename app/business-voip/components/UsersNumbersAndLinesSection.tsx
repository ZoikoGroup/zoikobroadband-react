"use client";

import React, { useState } from "react";
import Link from "next/link";
import { User, ListFilter, ArrowDown, Smartphone, Clock } from "lucide-react";

interface CallingDimensionItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly sizingNote: string;
}

const CALLING_DIMENSIONS: readonly CallingDimensionItem[] = [
  {
    id: "users",
    icon: User,
    title: "Users",
    description:
      "The people who make and take calls. Not every user needs their own number or device.",
    sizingNote:
      "User counts and call roles are reviewed during discovery rather than assumed from headcount alone.",
  },
  {
    id: "numbers",
    icon: ListFilter,
    title: "Numbers",
    description:
      "The phone numbers you publish. You may keep existing numbers or add new ones, subject to checks.",
    sizingNote:
      "Number portability and new number allocation are checked before any transfer or cutover is planned.",
  },
  {
    id: "concurrent-calls",
    icon: ArrowDown,
    title: "Concurrent calls",
    description:
      "How many calls happen at once. This often matters more than the number of people.",
    sizingNote:
      "Peak simultaneous call volume across teams and sites is assessed alongside broadband capacity.",
  },
  {
    id: "devices",
    icon: Smartphone,
    title: "Devices",
    description:
      "Desk phones, apps and headsets. We check what you have before assuming anything is compatible.",
    sizingNote:
      "Existing handsets, adapters and network gear are checked for compatibility before anything is proposed.",
  },
] as const;

export default function UsersNumbersAndLinesSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeDimension = CALLING_DIMENSIONS.find(
    (item) => item.id === selectedId,
  );

  return (
    <section
      id="numbers-and-devices"
      aria-label="Users, numbers and lines aren't the same thing"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              NUMBERS &amp; DEVICES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Users, numbers and lines aren&apos;t the same
            <br className="hidden sm:inline" /> thing
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            A common mix-up. We size things on how your business actually calls
            &mdash; not a simple &ldquo;one user, one line&rdquo; sum.
          </p>
        </div>

        {/* 4-Column Calling Dimensions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {CALLING_DIMENSIONS.map((item) => {
            const IconComponent = item.icon;
            const isSelected = selectedId === item.id;

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedId((prev) => (prev === item.id ? null : item.id))
                }
                className={`rounded-2xl p-6 text-left flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white border-[1.5px] border-[#073763] shadow-sm"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Full-Width Keeping Your Number Notice */}
        <div className="bg-[#F4F9FF] border border-gray-200/90 rounded-2xl px-6 py-4 sm:px-7 sm:py-5 flex items-start gap-4 shadow-2xs">
          <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
            <Clock className="w-4.5 h-4.5 stroke-[2]" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
              Keeping your number
            </h3>

            <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              Moving a number to Zoiko may be possible, subject to eligibility
              and your current provider &mdash; it isn&apos;t guaranteed, and
              nothing is ported without a proper check. See{" "}
              <Link
                href="/keep-your-phone-number"
                className="font-bold text-[#073763] underline underline-offset-2 hover:text-[#0E2F52]"
              >
                Keep Your Number
              </Link>{" "}
              for how porting works.
            </p>
          </div>
        </div>

        {/* Selected Dimension Sizing Note */}
        {activeDimension && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-[#F8FAFC] border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeDimension.title}:
              </strong>{" "}
              {activeDimension.sizingNote}
            </span>

            <a
              href="#resilience"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Next: Resilience &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
