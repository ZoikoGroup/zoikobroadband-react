"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface BusinessVoipFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const BUSINESS_VOIP_FAQ_ITEMS: readonly BusinessVoipFaqItem[] = [
  {
    id: "what-is-business-voip",
    question: "What is business VoIP?",
    answer:
      "VoIP carries business calls over your internet connection instead of a traditional phone line. A \u201cdigital line\u201d is the modern replacement for analogue and ISDN services being retired across the UK.",
  },
  {
    id: "can-i-keep-my-business-number",
    question: "Can I keep my business number?",
    answer:
      "Moving an existing number may be possible, subject to number eligibility, range rules and your current provider \u2014 it isn\u2019t guaranteed, and nothing is ported without proper checks and agreement first.",
  },
  {
    id: "will-voip-work-in-a-power-cut",
    question: "Will VoIP work in a power cut?",
    answer:
      "Because digital voice relies on power and an active internet connection, calls may not work during a power cut or broadband outage. Plan realistic continuity options for important calls and keep an alternative such as a charged mobile available.",
  },
  {
    id: "what-about-my-alarm-lift-or-card-machine",
    question: "What about my alarm, lift or card machine?",
    answer:
      "Lifts, fire alarms, intruder alarms, card payment machines, door entry systems and telecare devices can depend on an old phone line. Tell us before any migration so we can arrange a specialist review and never move a critical line until it\u2019s safe.",
  },
  {
    id: "how-much-does-it-cost",
    question: "How much does it cost?",
    answer:
      "We don\u2019t publish a fixed price or one-size bundle here because business setups vary by users, numbers, concurrent calls, devices, connectivity and site needs. A specialist scopes your requirements and confirms options before anything is proposed.",
  },
  {
    id: "how-long-does-migration-take",
    question: "How long does migration take?",
    answer:
      "Timelines depend on discovery, technical and safety checks, number checks or porting, equipment compatibility and site readiness. No cutover, port or go-live date is set until it\u2019s reviewed and approved.",
  },
  {
    id: "is-my-voip-secure",
    question: "Is my VoIP secure?",
    answer:
      "Security depends on your network setup, equipment configuration, access controls and call-handling practices. We review technical and operational considerations as part of planning rather than promising blanket security claims here.",
  },
] as const;

export default function BusinessVoipAnsweredFaqSection() {
  const [openId, setOpenId] = useState<string | null>("what-is-business-voip");

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Business VoIP frequently asked questions"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            Business VoIP, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy CTA Card + Office Specialist Visual Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Prefer to talk first?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Our business team can walk through your setup and plan a safe
                  migration. The inquiry is consultative &mdash; nothing is
                  activated or ported from this page.
                </p>

                <Link
                  href="#guided-inquiry"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Start the inquiry</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
              <Image
                src="/Images/voip/2.png"
                alt="Business specialist speaking on a phone at a desk with a laptop"
                fill
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {BUSINESS_VOIP_FAQ_ITEMS.map((item) => {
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
