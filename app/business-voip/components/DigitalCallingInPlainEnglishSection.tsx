"use client";

import React, { useState } from "react";
import { Wifi, Smartphone, ShieldCheck } from "lucide-react";

interface VoipOverviewCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly detailNote: string;
}

const VOIP_OVERVIEW_CARDS: readonly VoipOverviewCardItem[] = [
  {
    id: "calls-over-the-internet",
    icon: Wifi,
    title: "Calls over the internet",
    description:
      "Your voice travels as data over your broadband, so call quality depends on your connection, not a dedicated copper line.",
    detailNote:
      "Broadband stability, bandwidth headroom and local network readiness are reviewed before planning cutover.",
  },
  {
    id: "flexible-devices",
    icon: Smartphone,
    title: "Flexible devices",
    description:
      "Use desk phones, a computer or a mobile app. The same number can reach you across devices, where supported.",
    detailNote:
      "Supported endpoints and multi-device routing depend on your business setup and are confirmed during discovery.",
  },
  {
    id: "replacing-legacy-lines",
    icon: ShieldCheck,
    title: "Replacing legacy lines",
    description:
      "Analogue (PSTN) and ISDN services are being withdrawn across the UK. Moving to digital is the path forward \u2014 we\u2019ll help you plan it safely rather than rush it.",
    detailNote:
      "Migrations are scheduled around operational dependencies and safety checks rather than arbitrary deadlines.",
  },
] as const;

export default function DigitalCallingInPlainEnglishSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = VOIP_OVERVIEW_CARDS.find((card) => card.id === selectedId);

  return (
    <section
      id="digital-calling-overview"
      aria-label="Digital calling, in plain English"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              WHAT IS VOIP?
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Digital calling, in plain English
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            VoIP (Voice over IP) carries calls over your internet connection
            instead of a traditional phone line. A &ldquo;digital line&rdquo; is
            the modern replacement for the old analogue and ISDN services being
            retired.
          </p>
        </div>

        {/* 3-Column Overview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VOIP_OVERVIEW_CARDS.map((card) => {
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

        {/* Selected Card Context Note */}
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
              {activeCard.detailNote}
            </span>

            <a
              href="#ways-to-connect"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Explore ways to connect &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
