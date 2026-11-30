"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface CallFeatureFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const CALL_FEATURE_FAQ_ITEMS: readonly CallFeatureFaqItem[] = [
  {
    id: "are-these-features-available-on-my-plan",
    question: "Are these features available on my plan?",
    answer:
      "Not necessarily. These are candidate capabilities \u2014 availability depends on your plan, account and devices. We confirm what applies to you before anything is set up or billed.",
  },
  {
    id: "how-much-do-call-features-cost",
    question: "How much do call features cost?",
    answer:
      "Some features are included in a plan while others may be add-ons or carry usage charges (such as forwarded-call legs). Any one-off setup or recurring charges, VAT treatment and minimum terms are confirmed for your quote before you commit.",
  },
  {
    id: "can-i-legally-record-calls",
    question: "Can I legally record calls?",
    answer:
      "Call recording capability depends on your plan and equipment, and any recording practice must comply with applicable privacy, notice and consent obligations. We confirm technical options without giving legal advice.",
  },
  {
    id: "will-my-phone-work-in-a-power-cut",
    question: "Will my phone work in a power cut?",
    answer:
      "Digital voice usually relies on working power and broadband, so it may not work during a power cut or outage. Plan a backup for emergency (999/112) calls and let us know before switching if anyone depends on a phone line, care alarm or telecare device.",
  },
  {
    id: "can-i-keep-my-existing-number-and-features",
    question: "Can I keep my existing number and features?",
    answer:
      "Number retention depends on eligibility and porting rules, while individual features depend on plan and device compatibility. We review your current setup first rather than assuming every feature transfers automatically.",
  },
  {
    id: "what-happens-when-i-request-a-quote",
    question: "What happens when I request a quote?",
    answer:
      "Nothing is activated or ordered from the enquiry form. We log your request with a reference, follow up by email and check feature compatibility, plan fit and costs (incl VAT) before anything changes.",
  },
] as const;

export default function CallFeaturesAnsweredFaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    "are-these-features-available-on-my-plan",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Call features frequently asked questions"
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
            Call features, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy Specialist CTA Card + Specialist Visual */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Not sure what you need?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Tell us how your calls work today and what you&apos;d like to
                  improve &mdash; our business team can map features to your
                  setup. Nothing here activates a service.
                </p>

                <Link
                  href="#ask-about-a-feature"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Speak to a specialist</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
              <Image
                src="/Images/calling/4.png"
                alt="Specialist with headset at a desk surrounded by call quality and satisfaction indicators"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {CALL_FEATURE_FAQ_ITEMS.map((item) => {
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
