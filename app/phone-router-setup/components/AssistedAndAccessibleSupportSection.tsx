"use client";

import React, { useState } from "react";
import { UserCheck, Mail, Info } from "lucide-react";

interface SupportOptionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly nextStepNote: string;
}

const SUPPORT_OPTION_CARDS: readonly SupportOptionCardItem[] = [
  {
    id: "assisted-setup",
    icon: UserCheck,
    title: "Assisted setup",
    description:
      "We can guide you through setup, or arrange support \u2014 especially if you have a care or safety dependency.",
    nextStepNote:
      "If a care alarm, telecare, medical alert, lift or payment device is involved, hold changes until our team and your device supplier check compatibility.",
  },
  {
    id: "help-without-your-phone",
    icon: Mail,
    title: "Help without your phone",
    description:
      "Reach us by email or the online help centre, or from a mobile \u2014 so you\u2019re not stuck on a line that isn\u2019t working.",
    nextStepNote:
      "Use a charged mobile phone, email or online support channels rather than relying on a line currently being set up or experiencing faults.",
  },
  {
    id: "accessibility-and-carers",
    icon: Info,
    title: "Accessibility & carers",
    description:
      "Need another format, or support for a carer or family member? Ask \u2014 accessible help is available.",
    nextStepNote:
      "Let our team know if you need accessible formats or if a carer or family member is coordinating setup and safety checks on your behalf.",
  },
] as const;

export default function AssistedAndAccessibleSupportSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = SUPPORT_OPTION_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="get-help"
      aria-label="Assisted and accessible support"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              GET HELP
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Assisted &amp; accessible support
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Prefer help setting up, or rely on your line for care? Use a route
            that doesn&apos;t need the affected phone.
          </p>
        </div>

        {/* 3-Column Support Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUPPORT_OPTION_CARDS.map((card) => {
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

        {/* Selected Support Route Guidance Strip */}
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
              {activeCard.nextStepNote}
            </span>

            <a
              href="#faqs"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Read setup FAQs &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
