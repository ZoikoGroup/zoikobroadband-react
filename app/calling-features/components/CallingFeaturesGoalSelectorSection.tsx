"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Ban, CornerUpLeft, Info, List, Mail, UserCheck } from "lucide-react";

export type CallingFeatureGoalId =
  | "all-features"
  | "know-whos-calling"
  | "manage-missed-calls"
  | "reduce-unwanted-calls"
  | "manage-incoming-calls";

interface CallingAnchorNavItem {
  readonly label: string;
  readonly href: string;
}

interface CallingGoalCardItem {
  readonly id: CallingFeatureGoalId;
  readonly label: string;
  readonly categorySummary: string;
  readonly icon: React.ComponentType<{ className?: string }>;
}

const CALLING_ANCHOR_NAV: readonly CallingAnchorNavItem[] = [
  { label: "By goal", href: "#by-goal" },
  { label: "All features", href: "#explore-features" },
  { label: "Costs & billing", href: "#costs-and-billing" },
  { label: "Compatibility", href: "#compatibility" },
  { label: "Voice continuity", href: "#voice-continuity" },
  { label: "Privacy", href: "#privacy" },
  { label: "Ask us", href: "#ask-about-a-feature" },
  { label: "FAQs", href: "#faqs" },
] as const;

const CALLING_GOAL_CARDS: readonly CallingGoalCardItem[] = [
  {
    id: "all-features",
    label: "All features",
    categorySummary:
      "Showing all approved calling feature categories — availability, compatibility and any charges depend on your plan and equipment.",
    icon: List,
  },
  {
    id: "know-whos-calling",
    label: "Know who\u2019s calling",
    categorySummary:
      "Caller identification categories — availability depends on compatible handsets, line setup and your plan.",
    icon: UserCheck,
  },
  {
    id: "manage-missed-calls",
    label: "Manage missed calls",
    categorySummary:
      "Voicemail and missed-call handling categories — setup and plan rules are confirmed before anything changes.",
    icon: Mail,
  },
  {
    id: "reduce-unwanted-calls",
    label: "Reduce unwanted calls",
    categorySummary:
      "Call screening and blocking categories — behaviour varies by plan, service type and equipment support.",
    icon: Ban,
  },
  {
    id: "manage-incoming-calls",
    label: "Manage incoming calls",
    categorySummary:
      "Call waiting and call diversion categories — subject to equipment compatibility and plan terms.",
    icon: CornerUpLeft,
  },
] as const;

interface CallingFeaturesGoalSelectorSectionProps {
  readonly selectedGoal?: CallingFeatureGoalId;
  readonly onSelectGoal?: (goalId: CallingFeatureGoalId) => void;
}

export default function CallingFeaturesGoalSelectorSection({
  selectedGoal: controlledGoal,
  onSelectGoal,
}: CallingFeaturesGoalSelectorSectionProps) {
  const [internalGoal, setInternalGoal] =
    useState<CallingFeatureGoalId>("all-features");

  const activeGoalId = controlledGoal ?? internalGoal;

  const handleGoalSelect = (goalId: CallingFeatureGoalId) => {
    setInternalGoal(goalId);
    onSelectGoal?.(goalId);
  };

  const activeGoalItem = CALLING_GOAL_CARDS.find(
    (item) => item.id === activeGoalId,
  );

  return (
    <div className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Horizontal Section Anchor Sub-Navigation */}
      <nav
        aria-label="Calling features sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start lg:justify-center gap-6 sm:gap-9 lg:gap-11 overflow-x-auto py-3.5 no-scrollbar">
            {CALLING_ANCHOR_NAV.map((navItem) => (
              <Link
                key={navItem.label}
                href={navItem.href}
                className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
              >
                {navItem.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Goal Selector Content */}
      <section
        id="by-goal"
        aria-label="What do you want calls to do?"
        className="w-full py-12 sm:py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          {/* Amber-Accented Plan & Equipment Notice Banner */}
          <div className="bg-[#FFFFFF] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 mb-14 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Availability depends on your plan and equipment
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                The features below are a guide, not a confirmed availability
                list. Availability, compatibility and any charges depend on your
                plan and equipment, and some may not apply to your home. We
                confirm what&apos;s available for your plan before anything is
                set up or billed.
              </p>
            </div>
          </div>

          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                BY GOAL
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              What do you want calls to do?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Pick a goal to narrow the catalogue. This maps to approved
              categories &mdash; it doesn&apos;t recommend a specific feature or
              imply it&apos;s available to you.
            </p>
          </div>

          {/* 5-Card Goal Selector Row */}
          <div
            role="radiogroup"
            aria-label="What do you want calls to do?"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
          >
            {CALLING_GOAL_CARDS.map((goal) => {
              const IconComponent = goal.icon;
              const isSelected = activeGoalId === goal.id;

              return (
                <button
                  key={goal.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleGoalSelect(goal.id)}
                  className={`rounded-2xl px-4 py-6 flex flex-col items-center justify-center text-center gap-3 transition-all cursor-pointer min-h-[132px] ${
                    isSelected
                      ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                  }`}
                >
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isSelected
                        ? "bg-[#073763] text-white"
                        : "bg-[#E8F0F8] text-[#0A3A66]"
                    }`}
                  >
                    <IconComponent className="w-4 h-4 stroke-[2.2]" />
                  </div>

                  <span className="text-xs sm:text-[13px] font-bold text-[#0E2F52] leading-snug">
                    {goal.label}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Filter Status Note */}
          {activeGoalItem && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-gray-600"
            >
              <span>
                <strong className="font-bold text-[#0E2F52]">
                  {activeGoalItem.label}:
                </strong>{" "}
                {activeGoalItem.categorySummary}
              </span>

              <a
                href="#explore-features"
                className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
              >
                View matching categories &rarr;
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
