"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface CloudPhoneFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const CLOUD_PHONE_FAQ_ITEMS: readonly CloudPhoneFaqItem[] = [
  {
    id: "what-is-a-cloud-phone-system",
    question: "What is a cloud phone system?",
    answer:
      "It\u2019s a business phone system that runs in the cloud and connects over your internet, rather than relying on a traditional phone line. Your team makes and takes calls across desk phones, computers or a mobile app, where supported.",
  },
  {
    id: "which-features-will-i-get",
    question: "Which features will I get?",
    answer:
      "Features depend on your plan, setup and confirmed eligibility rather than a fixed bundle. We talk through routing, queues, apps, reporting and integrations during consultation and confirm what applies before anything is set up.",
  },
  {
    id: "can-i-keep-my-business-numbers",
    question: "Can I keep my business numbers?",
    answer:
      "Often yes, depending on line type, number range and account eligibility. Tell us which numbers you want to keep so our team can run a porting check first \u2014 nothing is ported until you confirm.",
  },
  {
    id: "will-it-work-in-a-power-cut",
    question: "Will it work in a power cut?",
    answer:
      "Because cloud phone systems rely on power and internet connectivity, calls may not work during a power cut or broadband outage. Keep an alternative such as a charged mobile and plan resilience options with a specialist.",
  },
  {
    id: "what-about-my-alarm-or-card-machine",
    question: "What about my alarm or card machine?",
    answer:
      "Alarms, lifts, telecare, card payment machines and fax lines can depend on legacy phone lines. Let us know before switching so we can arrange a specialist safety check and avoid moving an essential line prematurely.",
  },
  {
    id: "how-much-does-it-cost",
    question: "How much does it cost?",
    answer:
      "Costs depend on licences or seats, hardware and setup where applicable, calling and VAT basis, and contract terms. We don\u2019t quote a one-size-fits-all price on this page \u2014 your specialist review sets out the clear basis before you commit.",
  },
] as const;

export default function CloudPhoneSolutionsFaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    "what-is-a-cloud-phone-system",
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Cloud phone solutions frequently asked questions"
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
            Cloud phone solutions, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy CTA Card + Security & Cloud Visual Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Prefer to talk it through?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Tell us how your team calls and a specialist will review what
                  fits. The inquiry is consultative &mdash; nothing is activated
                  or ported from this page.
                </p>

                <Link
                  href="#needs-finder"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Discuss your phone setup</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-[#081A2E]">
              <Image
                src="/Images/digital/5.png"
                alt="Smartphone displaying cloud security and connected business communications controls"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {CLOUD_PHONE_FAQ_ITEMS.map((item) => {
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
