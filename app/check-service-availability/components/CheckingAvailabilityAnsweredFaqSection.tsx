"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface CheckingAvailabilityFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const CHECKING_AVAILABILITY_FAQ_ITEMS: readonly CheckingAvailabilityFaqItem[] =
  [
    {
      id: "why-do-you-need-my-exact-address",
      question: "Why do you need my exact address?",
      answer:
        "Availability is decided at property level \u2014 neighbouring premises in the same postcode can differ. We resolve your exact address so the result is accurate, rather than guess from a postcode.",
    },
    {
      id: "does-an-available-result-mean-i-can-switch-now",
      question: "Does an \u201cavailable\u201d result mean I can switch now?",
      answer:
        "A positive availability result is only a starting point. You still need a readiness and safety check \u2014 including checking for care alarms, telecare, emergency location details and power-cut backup \u2014 before anything changes.",
    },
    {
      id: "my-address-isnt-listed-what-now",
      question: "My address isn\u2019t listed \u2014 what now?",
      answer:
        "Double-check the postcode and try again, or ask our team to help locate your exact premises. We never guess an address or claim a coverage result without matching your specific property.",
    },
    {
      id: "no-result-or-an-error-is-it-not-available",
      question: "No result, or an error \u2014 is it not available?",
      answer:
        "No. A temporary lookup problem or connection issue means we couldn\u2019t complete the check right now, which is different from \u201cnot currently available\u201d. You can retry shortly or use Get help for assistance.",
    },
    {
      id: "i-use-a-care-alarm-or-telecare-can-i-still-check",
      question: "I use a care alarm or telecare \u2014 can I still check?",
      answer:
        "Yes, you can run an availability check safely because nothing is ordered or switched. However, do not disconnect a care device or make any line changes until our team completes an assisted safety review.",
    },
    {
      id: "does-this-create-an-order",
      question: "Does this create an order?",
      answer:
        "No. Checking your postcode and premises is a service check only \u2014 nothing is ordered, activated, ported or billed from this check.",
    },
  ] as const;

export default function CheckingAvailabilityAnsweredFaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    "why-do-you-need-my-exact-address",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Checking availability frequently asked questions"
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
            Checking availability, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy CTA Card + Document Verification Visual */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Checked and ready?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  A positive result is a start &mdash; you&apos;ll still need a
                  readiness and safety check. If you rely on your line for care
                  or emergencies, get help before switching.
                </p>

                <Link
                  href="#address-checker"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Check my address</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
              <Image
                src="/Images/check/2.png"
                alt="Digital verification checklist graphic over a laptop workspace"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {CHECKING_AVAILABILITY_FAQ_ITEMS.map((item) => {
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
