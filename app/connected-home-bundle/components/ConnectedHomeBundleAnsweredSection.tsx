"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface ConnectedHomeFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const CONNECTED_HOME_FAQ_ITEMS: readonly ConnectedHomeFaqItem[] = [
  {
    id: "whats-in-the-connected-home-bundle",
    question: "What's in the Connected Home Bundle?",
    answer:
      "A broadband base, whole-home Wi-Fi coverage (a router, plus mesh or extenders for larger homes), and optional connected devices. You take only what suits your home, and each part is confirmed for your address.",
  },
  {
    id: "will-i-get-perfect-wi-fi-everywhere",
    question: "Will I get perfect Wi-Fi everywhere?",
    answer:
      "No \u2014 we don't promise flawless Wi-Fi in every corner. Real-world coverage depends on your home's size, layout, wall materials, floor plan and local interference, so we size equipment to suit your home realistically.",
  },
  {
    id: "is-this-a-home-security-or-alarm-service",
    question: "Is this a home security or alarm service?",
    answer:
      "No. These are residential connected home options, not a monitored security or alarm service or an emergency dispatch system.",
  },
  {
    id: "how-do-the-connected-devices-work",
    question: "How do the connected devices work?",
    answer:
      "Where offered and compatible with your setup, connected devices work alongside your home network and supported app or hub. We confirm the exact model and revision, support period and compatibility separately.",
  },
  {
    id: "are-there-extra-subscriptions",
    question: "Are there extra subscriptions?",
    answer:
      "Any optional or required device subscription, cloud service or support term is shown up front rather than hidden in a headline price \u2014 nothing is assumed without being confirmed first.",
  },
  {
    id: "how-much-does-it-cost",
    question: "How much does it cost?",
    answer:
      "Any figures shown before checking your address are illustrative, incl. VAT, to show how options are structured. Actual itemised pricing (incl. VAT), equipment options and terms are confirmed for your address before you order.",
  },
] as const;

export default function ConnectedHomeBundleAnsweredSection() {
  const [openId, setOpenId] = useState<string | null>(
    "whats-in-the-connected-home-bundle",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Connected Home Bundle, answered"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HELP &amp; ANSWERS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
            Connected Home Bundle, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy Options CTA Card + Connected Home Visual */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Want to see your options?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Check availability, size your coverage, and add only the
                  devices that suit your home. Everything is confirmed for your
                  address before you order.
                </p>

                <Link
                  href="#check-availability"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Check Availability</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
              <Image
                src="/Images/connect/1.png"
                alt="Connected home rooms and wireless coverage overview"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {CONNECTED_HOME_FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl transition-all ${
                    isOpen
                      ? "bg-white border border-[#F59E0B]/70 border-l-4 border-l-[#F5B82E] shadow-xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleItem(item.id)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] leading-snug">
                      {item.question}
                    </span>

                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0A3A66] text-white"
                          : "bg-[#EEF4FA] text-[#0A3A66]"
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-3.5 h-3.5 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-0.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
