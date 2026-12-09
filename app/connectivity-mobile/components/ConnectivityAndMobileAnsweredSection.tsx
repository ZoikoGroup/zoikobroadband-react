"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface ConnectivityFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const CONNECTIVITY_FAQ_ITEMS: readonly ConnectivityFaqItem[] = [
  {
    id: "do-i-have-to-take-both-services",
    question: "Do I have to take both services?",
    answer:
      "No. Connectivity and mobile are shown and priced separately, and you can take either or both \u2014 subject to each being available at your premises.",
  },
  {
    id: "is-there-a-discount-for-bundling",
    question: "Is there a discount for bundling?",
    answer:
      "We do not promise or imply a combined bundle discount unless it genuinely applies and is set out clearly in your quote. Each service has its own price (ex VAT) confirmed before you order.",
  },
  {
    id: "will-mobile-work-where-i-live",
    question: "Will mobile work where I live?",
    answer:
      "Mobile coverage depends on the network in your area and indoor/outdoor conditions. We check coverage rather than assume it, and your team can use SIM or eSIM where supported.",
  },
  {
    id: "do-i-need-a-phone-line-for-broadband-or-mobile",
    question: "Do I need a phone line for broadband or mobile?",
    answer:
      "Not necessarily. Full fibre connectivity is provisioned per premises where available, and mobile lines run on mobile coverage rather than requiring a fixed phone line \u2014 though any critical alarms or existing lines at a site are checked separately.",
  },
  {
    id: "how-much-does-it-all-cost",
    question: "How much does it all cost?",
    answer:
      "Costs depend on what is available at your address and which connectivity and mobile options you choose. All prices are shown ex VAT and confirmed per service before you commit.",
  },
] as const;

export default function ConnectivityAndMobileAnsweredSection() {
  const [openId, setOpenId] = useState<string | null>(
    "do-i-have-to-take-both-services",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Connectivity & mobile, answered"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              HELP &amp; ANSWERS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
            Connectivity &amp; mobile, answered
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Want to see your options?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Check availability to see what can be offered at your address,
                  per service. You don&apos;t have to take all three &mdash; mix
                  what suits you.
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

            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
              <Image
                src="/Images/connect/2.png"
                alt="Mobile connectivity and connected business network visual"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3.5">
            {CONNECTIVITY_FAQ_ITEMS.map((item) => {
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
