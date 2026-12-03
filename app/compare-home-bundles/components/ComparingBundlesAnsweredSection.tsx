"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface ComparingBundlesFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const COMPARING_BUNDLES_FAQ_ITEMS: readonly ComparingBundlesFaqItem[] = [
  {
    id: "are-these-prices-what-ill-actually-pay",
    question: "Are these prices what I'll actually pay?",
    answer:
      "The prices here are illustrative, incl VAT, to show how the comparison works. Your actual prices, fees and terms are confirmed for your address before you order \u2014 nothing here is a live offer.",
  },
  {
    id: "do-you-show-a-bundle-saving",
    question: "Do you show a bundle saving?",
    answer:
      "We only show a \u201csaving\u201d where one genuinely applies and is set out in full. Any cost differences in the comparison matrix are shown plainly rather than labelled as an assumed saving.",
  },
  {
    id: "why-do-i-need-to-check-my-address",
    question: "Why do I need to check my address?",
    answer:
      "Availability, technology type, speeds and VAT-inclusive pricing for each service depend on your premises and local coverage \u2014 we do not assume them from a postcode alone.",
  },
  {
    id: "can-i-compare-a-bundle-with-taking-services-separately",
    question: "Can I compare a bundle with taking services separately?",
    answer:
      "Yes. You can switch between comparing bundles side by side and comparing a bundle against taking individual services on their own, with each service checked and priced separately.",
  },
  {
    id: "do-i-have-to-enter-my-current-costs",
    question: "Do I have to enter my current costs?",
    answer:
      "No. Entering your current costs is never required, and we don't assume what you currently pay. Any personal estimate only uses figures you choose to share.",
  },
  {
    id: "does-comparing-create-an-order",
    question: "Does comparing create an order?",
    answer:
      "No. Selecting services, choosing sample bundles and viewing the comparison matrix are strictly for exploration and comparison \u2014 nothing is ordered, switched or billed unless you confirm an order.",
  },
] as const;

export default function ComparingBundlesAnsweredSection() {
  const [openId, setOpenId] = useState<string | null>(
    "are-these-prices-what-ill-actually-pay",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Comparing bundles, answered"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            Comparing bundles, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy Comparison CTA Card + Network Visual */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Ready to compare?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Pick your services, check availability, then choose 2&ndash;3
                  bundles. The comparison is illustrative until it&apos;s
                  confirmed for your address.
                </p>

                <Link
                  href="#choose-bundles"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Start comparison</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
              <Image
                src="/Images/compare/1.png"
                alt="Connected network analytics screens and service comparison overview"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {COMPARING_BUNDLES_FAQ_ITEMS.map((item) => {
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
