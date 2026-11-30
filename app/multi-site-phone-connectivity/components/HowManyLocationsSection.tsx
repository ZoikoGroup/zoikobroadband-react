"use client";

import React, { useState } from "react";
import { Home, BarChart2, HelpCircle } from "lucide-react";

interface SiteCountOption {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly watermark: string;
  readonly title: string;
  readonly description: string;
  readonly recommendedPath: string;
}

const SITE_COUNT_OPTIONS: readonly SiteCountOption[] = [
  {
    id: "just-one-site",
    icon: Home,
    watermark: "1",
    title: "Just one site",
    description:
      "A single location \u2014 a standard business broadband order.",
    recommendedPath:
      "Single-location inquiries can start with a standard business order or single-site voice review.",
  },
  {
    id: "2-5-sites",
    icon: BarChart2,
    watermark: "2+",
    title: "2\u20135 sites",
    description: "A small estate to plan and connect consistently.",
    recommendedPath:
      "Ideal for adding 2\u20135 premises to your portfolio below so we can review per-site readiness.",
  },
  {
    id: "6-or-more",
    icon: BarChart2,
    watermark: "6+",
    title: "6 or more",
    description: "A larger estate \u2014 our specialists plan these with you.",
    recommendedPath:
      "We recommend a staged portfolio list plus a specialist review for multi-site rollouts.",
  },
  {
    id: "not-sure-yet",
    icon: HelpCircle,
    watermark: "?",
    title: "Not sure yet",
    description: "Still mapping it out \u2014 we can help you scope it.",
    recommendedPath:
      "No commitment needed \u2014 start with the sites you know about or speak with a specialist.",
  },
] as const;

export default function HowManyLocationsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeOption = SITE_COUNT_OPTIONS.find((opt) => opt.id === selectedId);

  return (
    <section
      id="how-many-sites"
      aria-label="How many locations do you need to connect?"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-11">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HOW MANY SITES?
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-[1.15] mb-3">
            How many locations do you need to
            <br />
            connect?
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            This points you to the right path. One site is a standard business
            order; two or more is where multi-site planning helps.
          </p>
        </div>

        {/* 4-Column Location Count Grid */}
        <div
          role="radiogroup"
          aria-label="How many locations do you need to connect?"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {SITE_COUNT_OPTIONS.map((option) => {
            const IconComponent = option.icon;
            const isSelected = selectedId === option.id;

            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setSelectedId(option.id)}
                className={`relative overflow-hidden rounded-2xl p-6 text-left flex flex-col justify-between min-h-[215px] transition-all cursor-pointer ${
                  isSelected
                    ? "bg-white border-[1.5px] border-[#073763] shadow-sm"
                    : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                {/* Faint Top-Right Watermark Character */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute top-3 right-4 text-4xl sm:text-[42px] font-extrabold text-slate-100 leading-none tracking-tight"
                >
                  {option.watermark}
                </span>

                <div className="relative z-10">
                  {/* Soft Amber Icon Box */}
                  <div className="w-10 h-10 rounded-xl bg-[#FEF4DC] text-[#C98A15] flex items-center justify-center mb-5 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  {/* Card Title */}
                  <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0E2F52] mb-1.5 leading-snug">
                    {option.title}
                  </h3>

                  {/* Card Description */}
                  <p className="text-xs text-gray-500 leading-relaxed pr-4">
                    {option.description}
                  </p>
                </div>

                {/* Bottom "Choose" Action + Radio Indicator */}
                <div className="relative z-10 pt-6 flex items-center justify-between">
                  <span
                    className={`text-xs font-bold transition-colors ${
                      isSelected ? "text-[#073763]" : "text-[#0E2F52]"
                    }`}
                  >
                    {isSelected ? "Selected" : "Choose"}
                  </span>

                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                      isSelected ? "border-[#073763]" : "border-slate-300"
                    }`}
                  >
                    {isSelected && (
                      <span className="w-2 h-2 rounded-full bg-[#073763]" />
                    )}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Contextual Path Note when an Option is Selected */}
        {activeOption && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeOption.title}:
              </strong>{" "}
              {activeOption.recommendedPath}
            </span>

            <a
              href="#plan-my-sites"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Jump to site planner &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
