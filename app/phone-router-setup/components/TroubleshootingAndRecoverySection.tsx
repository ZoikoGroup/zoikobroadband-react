"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Wrench, Calendar, Video, ArrowRight } from "lucide-react";

interface TroubleshootingCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly actionLink?: {
    readonly label: string;
    readonly href: string;
  };
  readonly recoveryNote: string;
}

const TROUBLESHOOTING_CARDS: readonly TroubleshootingCardItem[] = [
  {
    id: "no-dial-tone-audio-issues",
    icon: Wrench,
    title: "No dial tone / audio issues",
    description:
      "Use the step-by-step guide \u2014 it screens for safety first and never suggests a 999 test call.",
    actionLink: {
      label: "Help & Troubleshooting",
      href: "/help-and-troubleshooting",
    },
    recoveryNote:
      "Confirm power and broadband connection first, verify your handset is in the assigned voice port, and test with an ordinary call rather than calling 999.",
  },
  {
    id: "missed-visit-or-delay",
    icon: Calendar,
    title: "Missed visit or delay",
    description:
      "If an appointment was missed or setup is incomplete, don\u2019t cancel your existing service \u2014 contact support to reschedule or recover.",
    recoveryNote:
      "Keep existing arrangements in place until your appointment is rescheduled and confirmed by our team.",
  },
  {
    id: "damaged-or-missing-kit",
    icon: Video,
    title: "Damaged or missing kit",
    description:
      "If equipment is damaged or didn\u2019t arrive, tell us \u2014 don\u2019t improvise with other hardware or rewire anything.",
    recoveryNote:
      "Do not substitute unapproved power supplies or alter wall wiring; report missing or damaged items so replacement kit can be arranged.",
  },
] as const;

export default function TroubleshootingAndRecoverySection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = TROUBLESHOOTING_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="troubleshooting-recovery"
      aria-label="Troubleshooting and recovery"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              IF SOMETHING&apos;S WRONG
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Troubleshooting &amp; recovery
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            No dial tone, one-way audio or calls not reaching you? Use the safe,
            step-by-step guide. If a visit was missed or kit arrived damaged,
            we&apos;ll help recover it.
          </p>
        </div>

        {/* 3-Column Troubleshooting Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TROUBLESHOOTING_CARDS.map((card) => {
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

                {card.actionLink && (
                  <div className="pt-5">
                    <Link
                      href={card.actionLink.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0E2F52] hover:text-[#073763] transition-colors group"
                    >
                      <span>{card.actionLink.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Recovery Guidance Strip */}
        {activeCard && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-[#F8FAFC] border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeCard.title}:
              </strong>{" "}
              {activeCard.recoveryNote}
            </span>

            <a
              href="#get-help"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Get support help &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
