"use client";

import React, { useState } from "react";
import { Wifi, AlertTriangle, Shield } from "lucide-react";

interface ResilienceCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly resilienceNote: string;
}

const RESILIENCE_CARDS: readonly ResilienceCardItem[] = [
  {
    id: "bandwidth-and-quality",
    icon: Wifi,
    title: "Bandwidth & quality",
    description:
      "Enough upload and a stable connection help call quality. Congestion or poor Wi-Fi can affect calls.",
    resilienceNote:
      "Upload capacity, jitter/packet loss and wired vs. Wi-Fi paths are checked during discovery rather than assumed.",
  },
  {
    id: "power-and-outages",
    icon: AlertTriangle,
    title: "Power & outages",
    description:
      "Digital voice needs power and broadband, so it may not work in a power cut or outage. Plan a backup for important calls.",
    resilienceNote:
      "Because digital voice depends on mains power and active broadband, keep a charged mobile or alternative backup for essential calls.",
  },
  {
    id: "continuity-options",
    icon: Shield,
    title: "Continuity options",
    description:
      "Some setups can route to mobiles or voicemail if a site goes down. We discuss realistic options \u2014 we don\u2019t assume automatic backup.",
    resilienceNote:
      "Failover routing or voicemail behaviour depends on your plan and configuration and is agreed rather than assumed.",
  },
] as const;

export default function ConnectivityQualityAndContinuitySection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = RESILIENCE_CARDS.find((card) => card.id === selectedId);

  return (
    <section
      id="resilience"
      aria-label="Connectivity, quality and continuity"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              RESILIENCE
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Connectivity, quality and continuity
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Because calls run over the internet, your connection shapes the
            experience. We&apos;ll flag what matters &mdash; without promising
            uninterrupted service.
          </p>
        </div>

        {/* 3-Column Resilience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RESILIENCE_CARDS.map((card) => {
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

        {/* Selected Resilience Guidance Strip */}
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
              {activeCard.resilienceNote}
            </span>

            <a
              href="#emergency-and-essential-devices"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Next: Emergency &amp; essential devices &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
