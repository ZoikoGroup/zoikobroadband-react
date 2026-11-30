"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface MultiSiteFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const MULTI_SITE_FAQ_ITEMS: readonly MultiSiteFaqItem[] = [
  {
    id: "can-you-connect-phones-at-all-my-sites",
    question: "Can you connect phones at all my sites?",
    answer:
      "It depends on what\u2019s available at each premises \u2014 we check every site separately. We don\u2019t promise nationwide coverage; we review each location and tell you honestly what\u2019s possible.",
  },
  {
    id: "can-calls-move-between-sites",
    question: "Can calls move between sites?",
    answer:
      "Yes, where a shared numbering, routing or hosted phone setup is designed and supported for your locations. We map out internal transfers, ring groups and call routing per site during consultation.",
  },
  {
    id: "can-i-keep-our-numbers",
    question: "Can I keep our numbers?",
    answer:
      "Often yes, depending on line type, number range and account eligibility across each site. We run porting checks before any move and never port numbers until you confirm.",
  },
  {
    id: "what-about-care-alarms-or-critical-lines-at-a-site",
    question: "What about care alarms or critical lines at a site?",
    answer:
      "Care alarms, lifts, telecare, fire/intruder alarms and payment lines can depend on legacy phone lines. Flag any site with them \u2014 we hold readiness and arrange a specialist safety check before migrating essential lines.",
  },
  {
    id: "what-about-remote-or-moving-staff",
    question: "What about remote or moving staff?",
    answer:
      "Where supported by your setup, staff can use mobile or desktop apps or routed numbers across locations. Because emergency calling depends on registered addresses, we review location accuracy per user before go-live.",
  },
  {
    id: "how-much-does-it-cost",
    question: "How much does it cost?",
    answer:
      "Costs are reviewed per site based on setup, equipment, licences or routing options, ongoing charges and VAT basis. Nothing is billed from this page, and your specialist quote sets out the clear basis before you commit.",
  },
] as const;

export default function MultiSitePhoneOptionsFaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    "can-you-connect-phones-at-all-my-sites",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Multi-site phone options frequently asked questions"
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
            Multi&ndash;site phone options, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy CTA Card + Multi-Site Visual Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Prefer to talk it through?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  List your main sites and our business team will plan
                  availability, design and rollout with you. Nothing is ordered
                  from this page.
                </p>

                <Link
                  href="#plan-my-sites"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Plan my sites</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-[#081A2E]">
              <Image
                src="/Images/site/2.png"
                alt="Smartphone and connected multi-site network nodes visual"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {MULTI_SITE_FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;

              return (
                <div
                  key={item.id}
                  className={`rounded-2xl transition-all ${
                    isOpen
                      ? "bg-white border border-[#F59E0B]/70 border-l-4 border-l-[#F59E0B] shadow-xs"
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
