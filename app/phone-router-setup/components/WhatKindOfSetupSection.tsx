"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Home, ArrowUp, Clock } from "lucide-react";

interface SetupClassificationCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly guidance: string;
  readonly link?: {
    readonly label: string;
    readonly href: string;
  };
}

const SETUP_CLASSIFICATION_CARDS: readonly SetupClassificationCard[] = [
  {
    id: "home-or-business",
    icon: Home,
    title: "Home or business",
    description:
      "Home setups are usually simpler; business setups may involve extensions, equipment or multiple sites. Pick the one that fits.",
    guidance:
      "For multi-location estates or shared call routing, review our multi-site planning guide alongside your equipment setup.",
    link: {
      label: "Explore Multi-site Phone Options",
      href: "/multi-site-phone-options",
    },
  },
  {
    id: "new-migrating-or-installed",
    icon: ArrowUp,
    title: "New, migrating or installed",
    description:
      "Setting up for the first time, moving from a traditional line, or already installed and checking it works \u2014 the next steps differ.",
    guidance:
      "Never disconnect an existing line relied on for safety or alarms before checking equipment and placing a test call.",
  },
  {
    id: "already-have-an-order",
    icon: Clock,
    title: "Already have an order?",
    description:
      "Check your installation status in your account \u2014 we won\u2019t look up order details from this page.",
    guidance:
      "This setup guide is informational only and does not query live order or account records.",
    link: {
      label: "Sign in to check status",
      href: "/account/orders",
    },
  },
] as const;

export default function WhatKindOfSetupSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeCard = SETUP_CLASSIFICATION_CARDS.find(
    (card) => card.id === selectedId,
  );

  return (
    <section
      id="your-setup"
      aria-label="What kind of setup is this?"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              YOUR SETUP
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What kind of setup is this?
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            The steps differ by place and stage. This is to point you the right
            way &mdash; it doesn&apos;t look up your account.
          </p>
        </div>

        {/* 3-Column Setup Classification Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SETUP_CLASSIFICATION_CARDS.map((card) => {
            const IconComponent = card.icon;
            const isSelected = selectedId === card.id;

            return (
              <div
                key={card.id}
                onClick={() => setSelectedId(card.id)}
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(card.id);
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

                {card.link && (
                  <div className="pt-4">
                    <Link
                      href={card.link.href}
                      onClick={(e) => e.stopPropagation()}
                      className="text-xs font-semibold text-[#0A3A66] hover:underline underline-offset-2 transition-colors"
                    >
                      {card.link.label}
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Contextual Guidance Bar when a Card is Selected */}
        {activeCard && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeCard.title}:
              </strong>{" "}
              {activeCard.guidance}
            </span>

            <a
              href="#prepare"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Continue to preparation &rarr;
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
