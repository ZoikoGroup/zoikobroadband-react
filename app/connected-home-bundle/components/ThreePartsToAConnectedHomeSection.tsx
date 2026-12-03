"use client";

import React, { useState } from "react";
import { Cpu, Wifi } from "lucide-react";

interface ConnectedPartItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly detailNote: string;
  readonly actionHref: string;
  readonly actionLabel: string;
}

const CONNECTED_PARTS: readonly ConnectedPartItem[] = [
  {
    id: "broadband-base",
    icon: Wifi,
    title: "Broadband base",
    description:
      "Your home connection \u2014 full fibre where it\u2019s built, part fibre elsewhere. Availability and speed depend on your address.",
    detailNote:
      "Broadband forms the foundation of the bundle; line availability, technology type and speeds are verified for your premises rather than assumed.",
    actionHref: "#check-availability",
    actionLabel: "Check broadband availability",
  },
  {
    id: "whole-home-wi-fi",
    icon: Wifi,
    title: "Whole-home Wi-Fi",
    description:
      "Coverage equipment \u2014 a router, and mesh or extenders for larger homes \u2014 to help reach more rooms. We size it to your home, not a promise of \u201cperfect\u201d Wi-Fi.",
    detailNote:
      "Room layout, wall materials and floor plan influence indoor signal reach, so equipment sizing is scoped to suit your home realistically.",
    actionHref: "#coverage",
    actionLabel: "Explore coverage options",
  },
  {
    id: "optional-connected-devices",
    icon: Cpu,
    title: "Optional connected devices",
    description:
      "Where offered, add compatible devices. Each device\u2019s model, support period and any subscription are confirmed separately \u2014 nothing is assumed.",
    detailNote:
      "Devices are optional extras, not forced add-ons; exact model availability, compatibility and terms are confirmed before you commit.",
    actionHref: "#devices",
    actionLabel: "View device details",
  },
] as const;

export default function ThreePartsToAConnectedHomeSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activePart = CONNECTED_PARTS.find((part) => part.id === selectedId);

  return (
    <section
      id="whats-included"
      aria-label="Three parts to a connected home"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              WHAT&apos;S INCLUDED
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Three parts to a connected home
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            A broadband base, coverage for your rooms, and optional devices. You
            choose what suits you &mdash; the detail is confirmed for your home.
          </p>
        </div>

        {/* 3-Column Connected Home Parts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONNECTED_PARTS.map((part) => {
            const IconComponent = part.icon;
            const isSelected = selectedId === part.id;

            return (
              <div
                key={part.id}
                onClick={() =>
                  setSelectedId((prev) => (prev === part.id ? null : part.id))
                }
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId((prev) =>
                      prev === part.id ? null : part.id,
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
                    {part.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {part.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Part Detail Note */}
        {activePart && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activePart.title}:
              </strong>{" "}
              {activePart.detailNote}
            </span>

            <a
              href={activePart.actionHref}
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              {activePart.actionLabel} &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
