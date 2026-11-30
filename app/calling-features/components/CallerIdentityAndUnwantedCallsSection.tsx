"use client";

import React, { useState } from "react";
import { AlertTriangle, Ban, User } from "lucide-react";

interface PrivacyControlCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly controlNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const PRIVACY_CONTROL_CARDS: readonly PrivacyControlCardItem[] = [
  {
    id: "seeing-and-hiding-numbers",
    icon: User,
    title: "Seeing & hiding numbers",
    description:
      "Caller display shows a caller\u2019s number where it\u2019s presented; withheld, unknown or spoofed numbers may not show. You can withhold your own number on a call where allowed.",
    controlNote:
      "Number presentation and withholding depend on network rules, handset support and destination behaviour; some numbers may still appear or fail to display.",
    actionHref: "#explore-features",
    actionLabel: "Browse caller display & 141 features",
  },
  {
    id: "reducing-unwanted-calls",
    icon: Ban,
    title: "Reducing unwanted calls",
    description:
      "Anonymous call rejection and call barring can cut nuisance calls \u2014 but may also block legitimate callers who withhold their number. A way to recover is always provided.",
    controlNote:
      "Call blocking and barring options are reviewed against your plan before anything changes so you can keep reachability for genuine callers.",
    actionHref: "#ask-about-a-feature",
    actionLabel: "Ask about call controls",
  },
  {
    id: "emergency-calls-are-protected",
    icon: AlertTriangle,
    title: "Emergency calls are protected",
    description:
      "None of these controls block 999 or 112. Barring and rejection never apply to emergency calls.",
    controlNote:
      "Emergency dialling (999/112) is never barred or rejected by these features, though digital voice still depends on power, broadband and backup planning.",
    actionHref: "#voice-continuity",
    actionLabel: "Review voice continuity",
  },
] as const;

export default function CallerIdentityAndUnwantedCallsSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = PRIVACY_CONTROL_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="privacy"
      aria-label="Caller identity and unwanted calls"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PRIVACY &amp; CONTROL
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Caller identity and unwanted calls
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Some features help you see who&apos;s calling or cut nuisance calls.
            Here&apos;s how they behave, honestly.
          </p>
        </div>

        {/* 3-Column Privacy & Control Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRIVACY_CONTROL_CARDS.map((card) => {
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
                    setSelectedId((prev) =>
                      prev === card.id ? null : card.id,
                    );
                  }
                }}
                className={`bg-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all cursor-pointer ${
                  isSelected
                    ? "border-[1.5px] border-[#073763] shadow-sm"
                    : "border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                }`}
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Privacy & Control Note */}
        {activeCard && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeCard.title}:
              </strong>{" "}
              {activeCard.controlNote}
            </span>

            <a
              href={activeCard.actionHref}
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              {activeCard.actionLabel} &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
