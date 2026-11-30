"use client";

import React, { useState } from "react";
import { Monitor, Shield, Smartphone, Wifi } from "lucide-react";

interface CompatibilityCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly compatibilityNote: string;
}

const COMPATIBILITY_CARDS: readonly CompatibilityCardItem[] = [
  {
    id: "phones-and-handsets",
    icon: Smartphone,
    title: "Phones & handsets",
    description:
      "Some capabilities need a compatible handset or the right firmware.",
    compatibilityNote:
      "Handset model, DECT/IP support and current firmware version determine which calling features work reliably.",
  },
  {
    id: "apps-and-softphone",
    icon: Monitor,
    title: "Apps & softphone",
    description:
      "Softphone and mobile features depend on the OS, device and sign-in.",
    compatibilityNote:
      "Supported operating systems, app permissions, push notifications and account sign-in rules are checked before setup.",
  },
  {
    id: "network",
    icon: Wifi,
    title: "Network",
    description:
      "Voice quality and some features depend on your broadband and local network.",
    compatibilityNote:
      "Connection stability, router/firewall settings and local network conditions affect call clarity and feature behaviour.",
  },
  {
    id: "headsets-and-accessories",
    icon: Shield,
    title: "Headsets & accessories",
    description:
      "Accessory support varies \u2014 we\u2019ll flag anything specific your setup needs.",
    compatibilityNote:
      "Wired, USB, Bluetooth or hook-switch accessories are reviewed against your chosen devices before anything is changed.",
  },
] as const;

export default function DevicesAndServiceCompatibilitySection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = COMPATIBILITY_CARDS.find((card) => card.id === selectedId);

  return (
    <section
      id="compatibility"
      aria-label="Devices and service compatibility"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COMPATIBILITY
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Devices and service compatibility
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Features can depend on your phones, apps, network and the service
            you&apos;re on. We check compatibility before setting anything up.
          </p>
        </div>

        {/* 4-Column Compatibility Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {COMPATIBILITY_CARDS.map((card) => {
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
                className={`bg-white rounded-2xl p-6 flex flex-col justify-between transition-all cursor-pointer ${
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

        {/* Selected Compatibility Check Note */}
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
              {activeCard.compatibilityNote}
            </span>

            <a
              href="#ask-about-a-feature"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Check your setup &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
