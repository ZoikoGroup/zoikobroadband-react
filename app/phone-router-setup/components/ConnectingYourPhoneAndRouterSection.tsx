"use client";

import React, { useState } from "react";
import { Router, UserCheck, Phone, Info } from "lucide-react";

interface ConnectionStepCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly detailNote: string;
}

const CONNECTION_STEP_CARDS: readonly ConnectionStepCardItem[] = [
  {
    id: "find-your-model-guide",
    icon: Router,
    title: "Find your model guide",
    description:
      "Check the make, model and revision of your router/adapter, and use the official guide for it \u2014 that shows the assigned voice port.",
    detailNote:
      "Port labels and LED indicators vary by hardware revision \u2014 always match the guide to your exact model.",
  },
  {
    id: "with-or-without-an-ont",
    icon: UserCheck,
    title: "With or without an ONT",
    description:
      "Full fibre usually uses an ONT; other setups don\u2019t. Connect to the router or adapter as your guide shows \u2014 don\u2019t assume every home has an ONT.",
    detailNote:
      "Follow your model guide for whether the handset connects directly to the router or to a separate adapter.",
  },
  {
    id: "use-the-right-port",
    icon: Phone,
    title: "Use the right port",
    description:
      "Plug the phone into the assigned voice port on the router or adapter \u2014 not the old telephone wall socket, and don\u2019t rewire.",
    detailNote:
      "Do not alter internal extension wiring or plug into legacy wall sockets unless an approved engineer advises otherwise.",
  },
  {
    id: "dont-factory-reset",
    icon: Info,
    title: "Don\u2019t factory reset",
    description:
      "A factory reset isn\u2019t part of normal setup and can make things worse. Only use an approved reset with guidance, or ask us.",
    detailNote:
      "Resetting pre-configured voice or broadband settings can drop service and require support intervention.",
  },
] as const;

export default function ConnectingYourPhoneAndRouterSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = CONNECTION_STEP_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="connect"
      aria-label="Connecting your phone and router"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              CONNECT
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Connecting your phone and router
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Use the guide supplied for your model. Equipment varies &mdash; some
            homes have an ONT, some don&apos;t &mdash; so we won&apos;t show
            steps for a specific model here.
          </p>
        </div>

        {/* 4-Column Connection Guidance Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {CONNECTION_STEP_CARDS.map((card) => {
            const IconComponent = card.icon;
            const isSelected = selectedId === card.id;

            return (
              <button
                key={card.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() =>
                  setSelectedId((prev) => (prev === card.id ? null : card.id))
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
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Full-Width Unidentified Model Guidance Banner */}
        <div className="bg-[#F4F9FF] border border-gray-200/90 rounded-2xl px-6 py-4 sm:px-7 sm:py-5 flex items-start gap-4 shadow-2xs">
          <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
            <Info className="w-4.5 h-4.5 stroke-[2]" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
              Can&apos;t identify your model?
            </h3>

            <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              If you&apos;re not sure which device you have, don&apos;t guess at
              the wiring &mdash;{" "}
              <a
                href="#get-help"
                className="font-bold text-[#073763] underline underline-offset-2 hover:text-[#0E2F52]"
              >
                ask us
              </a>{" "}
              and we&apos;ll help identify it and point you to the right guide.
              We won&apos;t invent model-specific steps or labels.
            </p>
          </div>
        </div>

        {/* Selected Step Detail Note */}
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
              {activeCard.detailNote}
            </span>

            <a
              href="#verify"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Next: Verify your phone &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
