"use client";

import React, { useState } from "react";
import { AlertTriangle, Clock } from "lucide-react";

interface SafetyNoticeCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly actionNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const SAFETY_NOTICE_CARDS: readonly SafetyNoticeCardItem[] = [
  {
    id: "emergency-calls-and-location",
    icon: AlertTriangle,
    title: "Emergency calls (999 / 112) and your location",
    description:
      "Digital voice can be used anywhere there\u2019s internet, so the address held for emergency services must be correct \u2014 especially for remote or moving users. During a power cut or broadband outage it may not be possible to call 999, so keep an alternative (such as a charged mobile). We confirm your emergency location details before anything goes live.",
    actionNote:
      "Registered address accuracy and backup calling arrangements are reviewed prior to cutover.",
    actionHref: "#guided-inquiry",
    actionLabel: "Include in guided inquiry",
  },
  {
    id: "critical-line-dependencies",
    icon: Clock,
    title: "Does anything critical rely on your phone line?",
    description:
      "Lifts, fire alarms, intruder alarms, card payment machines, door entry systems and telecare devices can depend on an old phone line. If any of these apply \u2014 or you\u2019re not sure \u2014 tell us before any migration. We\u2019ll arrange a specialist review and won\u2019t move a line that something essential depends on until it\u2019s safe.",
    actionNote:
      "Critical lines are flagged for specialist review and held from migration until compatibility and continuity are verified.",
    actionHref: "#guided-inquiry",
    actionLabel: "Flag for specialist review",
  },
] as const;

export default function EmergencyAndEssentialDevicesSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeNotice = SAFETY_NOTICE_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="emergency-and-essential-devices"
      aria-label="Emergency calls and essential devices"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-5">
        {SAFETY_NOTICE_CARDS.map((card) => {
          const IconComponent = card.icon;
          const isSelected = selectedId === card.id;

          return (
            <div
              key={card.id}
              onClick={() =>
                setSelectedId((prev) => (prev === card.id ? null : card.id))
              }
              role="button"
              tabIndex={0}
              aria-pressed={isSelected}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedId((prev) => (prev === card.id ? null : card.id));
                }
              }}
              className={`bg-[#F4F9FF] rounded-2xl px-6 py-5 sm:px-7 sm:py-6 flex items-start gap-4 transition-all cursor-pointer ${
                isSelected
                  ? "border-[1.5px] border-[#073763] shadow-xs"
                  : "border border-gray-200/90 hover:border-gray-300 shadow-2xs"
              }`}
            >
              <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
                <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  {card.title}
                </h2>

                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          );
        })}

        {activeNotice && (
          <div
            role="status"
            aria-live="polite"
            className="bg-white border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeNotice.title}:
              </strong>{" "}
              {activeNotice.actionNote}
            </span>

            <a
              href={activeNotice.actionHref}
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              {activeNotice.actionLabel} &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
