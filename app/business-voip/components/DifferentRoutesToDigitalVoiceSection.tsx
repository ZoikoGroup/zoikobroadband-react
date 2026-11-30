"use client";

import React, { useState } from "react";

type RouteBadgeVariant = "illustrative" | "specialist";

interface DigitalVoiceRouteItem {
  readonly id: string;
  readonly badgeText: string;
  readonly badgeVariant: RouteBadgeVariant;
  readonly title: string;
  readonly description: string;
  readonly specialistNote: string;
}

const DIGITAL_VOICE_ROUTES: readonly DigitalVoiceRouteItem[] = [
  {
    id: "hosted-voip",
    badgeText: "Illustrative",
    badgeVariant: "illustrative",
    title: "Hosted VoIP",
    description:
      "The phone system lives in the cloud and your devices connect to it. Often suits businesses that want features without running their own equipment.",
    specialistNote:
      "Illustrative concept only \u2014 a specialist checks your broadband, device needs and call flows before any configuration is proposed.",
  },
  {
    id: "sip-connectivity",
    badgeText: "Illustrative",
    badgeVariant: "illustrative",
    title: "SIP connectivity",
    description:
      "Digital \u201clines\u201d (SIP) connect to a phone system you already run, such as an on-site or hosted PBX. Useful when you want to keep an existing system.",
    specialistNote:
      "Illustrative concept only \u2014 compatibility with your existing PBX or call platform is verified before anything is proposed.",
  },
  {
    id: "assisted-bespoke",
    badgeText: "Specialist choice",
    badgeVariant: "specialist",
    title: "Assisted / bespoke",
    description:
      "Multi-site, complex routing or unusual equipment? A specialist designs the right mix. We won\u2019t guess a configuration for you.",
    specialistNote:
      "Reviewed directly with a specialist across sites, numbers, devices and safety dependencies before any plan is suggested.",
  },
] as const;

export default function DifferentRoutesToDigitalVoiceSection() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const activeRoute = DIGITAL_VOICE_ROUTES.find(
    (route) => route.id === selectedId,
  );

  return (
    <section
      id="ways-to-connect"
      aria-label="Different routes to digital voice"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              WAYS TO CONNECT
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Different routes to digital voice
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            These are concepts to help the conversation &mdash; they&apos;re
            illustrative, not a priced product list. The right approach is
            agreed with a specialist.
          </p>
        </div>

        {/* 3-Column Route Concepts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DIGITAL_VOICE_ROUTES.map((route) => {
            const isSelected = selectedId === route.id;
            const badgeClasses =
              route.badgeVariant === "specialist"
                ? "bg-[#FEF3C7] text-[#92400E]"
                : "bg-[#E6EFF8] text-[#1E40AF]";

            return (
              <div
                key={route.id}
                onClick={() =>
                  setSelectedId((prev) => (prev === route.id ? null : route.id))
                }
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId((prev) =>
                      prev === route.id ? null : route.id,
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
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-full mb-5 ${badgeClasses}`}
                  >
                    {route.badgeText}
                  </span>

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {route.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {route.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Route Discussion Note */}
        {activeRoute && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 bg-white border border-gray-200/90 rounded-2xl px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-gray-600"
          >
            <span>
              <strong className="font-bold text-[#0E2F52]">
                {activeRoute.title}:
              </strong>{" "}
              {activeRoute.specialistNote}
            </span>

            <a
              href="#numbers-and-devices"
              className="font-bold text-[#073763] hover:underline underline-offset-2 shrink-0"
            >
              Next: Numbers &amp; devices &rarr;
            </a>
          </div>
        )}

        {/* Bottom Consultative Disclaimer */}
        <p className="mt-8 text-center text-xs text-gray-500 leading-relaxed">
          No product, price or capability is confirmed here. Your options are
          verified before anything is proposed.
        </p>
      </div>
    </section>
  );
}
