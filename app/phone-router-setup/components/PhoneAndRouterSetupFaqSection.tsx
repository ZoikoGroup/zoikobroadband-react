"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

interface PhoneSetupFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

const PHONE_SETUP_FAQ_ITEMS: readonly PhoneSetupFaqItem[] = [
  {
    id: "do-i-need-an-ont",
    question: "Do I need an ONT?",
    answer:
      "Not every setup uses an ONT. Full fibre connections often use an ONT box indoors, whereas other broadband or digital voice setups connect via a router or adapter. Check your equipment and supplied model guide rather than assuming.",
  },
  {
    id: "how-do-i-know-its-activated",
    question: "How do I know it\u2019s activated?",
    answer:
      "Don\u2019t rely on a dial tone or a ticked box alone. Confirmation comes through order/provisioning completion and verifying calls properly once your setup is ready \u2014 check your account status if you already have an order.",
  },
  {
    id: "how-do-i-test-my-phone",
    question: "How do I test my phone?",
    answer:
      "Verify using an ordinary call once safety checks and equipment steps are complete \u2014 never call 999 to test a line. If you experience no dial tone, one-way audio or incoming call issues, follow the troubleshooting guide or contact support.",
  },
  {
    id: "what-if-i-use-a-care-alarm-or-telecare",
    question: "What if I use a care alarm or telecare?",
    answer:
      "If anyone relies on the line for a care alarm, telecare, medical alert, lift line or payment device, hold self-setup and do not disconnect existing lines until checked. Arrange an assisted review and inform both your provider and device supplier first.",
  },
  {
    id: "what-if-my-appointment-is-missed-or-kit-is-damaged",
    question: "What if my appointment is missed or kit is damaged?",
    answer:
      "If an engineer visit is missed or setup is delayed, don\u2019t cancel your existing service \u2014 contact support to reschedule or recover. If equipment is damaged or missing, let us know rather than improvising with unapproved power supplies or rewiring.",
  },
] as const;

export default function PhoneAndRouterSetupFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faqs"
      aria-label="Phone and router setup frequently asked questions"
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
            Phone &amp; router setup, answered
          </h2>
        </div>

        {/* Two-Column Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Navy CTA Card + Router & Connected Network Visual Card */}
          <div className="lg:col-span-5 space-y-6">
            {/* Navy CTA Card */}
            <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
              <div className="relative z-10">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                  Not sure where to start?
                </h3>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                  Read the safety panel, run the preparation checklist, then
                  follow the guide for your equipment. If you rely on your line
                  for care or emergencies, get assisted help first.
                </p>

                <Link
                  href="#your-setup"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Find my setup steps</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Visual Card */}
            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-[#081A2E]">
              <Image
                src="/Images/phone/2.png"
                alt="Wireless router and connected home network visual"
                fill
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Accordion FAQ List */}
          <div className="lg:col-span-7 space-y-3.5">
            {PHONE_SETUP_FAQ_ITEMS.map((item) => {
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
