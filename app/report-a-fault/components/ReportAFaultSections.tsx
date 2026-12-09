"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  FileText,
  Mail,
  Plus,
  Shield,
  X,
} from "lucide-react";

type SafetyCheckChoice = "no-none" | "yes-or-unsure";

interface AfterReportCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface FaultFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface FaultRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const AFTER_REPORT_CARDS: readonly AfterReportCardItem[] = [
  {
    id: "you-get-a-reference",
    icon: FileText,
    title: "You get a reference",
    description:
      "It confirms we\u2019ve logged your report so you can follow it \u2014 it isn\u2019t a promised fix or a repair date.",
  },
  {
    id: "we-triage-it",
    icon: Clock,
    title: "We triage it",
    description:
      "Our team reviews the details, checks for wider issues, and routes it to the right place.",
  },
  {
    id: "safety-comes-first",
    icon: Shield,
    title: "Safety comes first",
    description:
      "If anything critical depends on the line, we prioritise a safety review \u2014 and never ask you to reset a critical line.",
  },
  {
    id: "we-follow-up",
    icon: Mail,
    title: "We follow up",
    description:
      "We\u2019ll update you by email. Any repair timescales or compensation are governed by your terms, not promised here.",
  },
] as const;

const FAULT_FAQ_ITEMS: readonly FaultFaqItem[] = [
  {
    id: "will-reporting-fix-it-or-give-repair-date",
    question: "Will reporting a fault fix it, or give me a repair date?",
    answer:
      "No. A report logs the issue and gives you a case reference so we can investigate and update you. It isn\u2019t a promised fix or a repair date \u2014 any timescales or compensation are governed by your terms.",
  },
  {
    id: "i-rely-on-my-line-for-care-what-should-i-do",
    question: "I rely on my line for care \u2014 what should I do?",
    answer:
      "Use the assisted path and let us know straight away. We won\u2019t ask you to reset a critical line, and we prioritise safety checks where care alarms, telecare or emergency needs apply.",
  },
  {
    id: "do-i-have-to-restart-my-equipment-first",
    question: "Do I have to restart my equipment first?",
    answer:
      "Never restart or unplug equipment if a care alarm, telecare device, lift or critical line depends on it. For standard broadband or voice issues where no critical dependency applies, basic checks can help when safe.",
  },
  {
    id: "what-does-the-outage-check-tell-me",
    question: "What does the outage check tell me?",
    answer:
      "It checks for wider known issues or area incidents so you can see whether an outage is already being tracked before logging a fault.",
  },
  {
    id: "what-information-should-i-include",
    question: "What information should I include?",
    answer:
      "Include the affected address, what service is impacted (broadband or phone/voice), what you\u2019re seeing, and whether any care or safety equipment depends on the line.",
  },
  {
    id: "is-this-an-emergency-service",
    question: "Is this an emergency service?",
    answer:
      "No. This is a fault reporting page, not an emergency service. If someone is in immediate danger or needs urgent help, call 999 (or 112) from a mobile.",
  },
] as const;

const FAULT_RELATED_PAGES: readonly FaultRelatedPageItem[] = [
  { title: "Start a report", href: "#safety-first" },
  { title: "Help & Troubleshooting", href: "/help-centre-faqs" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Emergency Calling Guidance", href: "/emergency-calling-guidance" },
  { title: "Phone & Router Setup", href: "/phone-router-setup" },
  { title: "Track Order", href: "/track-your-order" },
] as const;

export default function ReportAFaultSections() {
  const [safetyChoice, setSafetyChoice] = useState<SafetyCheckChoice | null>(
    null,
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "will-reporting-fix-it-or-give-repair-date",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Report a fault sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-8 sm:gap-16 lg:gap-24 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#safety-first"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety first
            </Link>
            <Link
              href="#known-issues"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Known issues
            </Link>
            <Link
              href="#start-report"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Report the fault
            </Link>
            <Link
              href="#what-happens-next"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What happens next
            </Link>
            <Link
              href="#faqs"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              FAQs
            </Link>
          </div>
        </div>
      </nav>

      <section
        id="known-issues"
        aria-label="In an emergency, call 999 — this isn't an emergency line"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF5F3] border border-[#F5D3CA] border-l-4 border-l-[#EA580C] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7C2D12] leading-snug">
                In an emergency, call 999 &mdash; this isn&apos;t an emergency
                line
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7C2D12]/85 leading-relaxed">
                If someone is in danger, call{" "}
                <strong className="font-bold text-[#7C2D12]">999</strong> (or{" "}
                <strong className="font-bold text-[#7C2D12]">112</strong>) from
                a mobile. Reporting a fault here doesn&apos;t reach emergency
                services. If your digital phone needs power and broadband and
                there&apos;s a power cut, use a charged mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="safety-first"
        aria-label="Before you report — a safety check"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SAFETY FIRST
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Before you report &mdash; a safety check
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              This comes first so we never put someone who relies on their line
              at risk. Answer honestly.
            </p>
          </div>

          <div
            id="start-report"
            className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs"
          >
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] mb-4 leading-snug">
              Does anyone at this property rely on the phone line for care or
              safety, or is this about power or telecare?
            </h3>

            <div
              role="radiogroup"
              aria-label="Line care or safety dependency check"
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <button
                type="button"
                role="radio"
                aria-checked={safetyChoice === "no-none"}
                onClick={() => setSafetyChoice("no-none")}
                className={`rounded-xl px-4 py-3.5 flex items-start gap-3 text-left transition-all cursor-pointer border ${
                  safetyChoice === "no-none"
                    ? "bg-[#EEF5FC] border-[#0A3A66]"
                    : "bg-white border-gray-200/90 hover:border-gray-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 rounded-full mt-0.5 shrink-0 flex items-center justify-center border ${
                    safetyChoice === "no-none"
                      ? "border-[#073763] bg-[#073763]"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {safetyChoice === "no-none" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </span>

                <div>
                  <span className="block text-xs sm:text-sm font-bold text-[#0E2F52] leading-snug">
                    No &mdash; none of these
                  </span>
                  <span className="block text-xs text-gray-500 mt-0.5 leading-relaxed">
                    No care alarm/telecare, and I have a backup for 999
                  </span>
                </div>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={safetyChoice === "yes-or-unsure"}
                onClick={() => setSafetyChoice("yes-or-unsure")}
                className={`rounded-xl px-4 py-3.5 flex items-start gap-3 text-left transition-all cursor-pointer border ${
                  safetyChoice === "yes-or-unsure"
                    ? "bg-[#EEF5FC] border-[#0A3A66]"
                    : "bg-white border-gray-200/90 hover:border-gray-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 rounded-full mt-0.5 shrink-0 flex items-center justify-center border ${
                    safetyChoice === "yes-or-unsure"
                      ? "border-[#073763] bg-[#073763]"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {safetyChoice === "yes-or-unsure" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </span>

                <div>
                  <span className="block text-xs sm:text-sm font-bold text-[#0E2F52] leading-snug">
                    Yes, or I&apos;m not sure
                  </span>
                  <span className="block text-xs text-gray-500 mt-0.5 leading-relaxed">
                    Care alarm, telecare, medical alert or a critical line
                  </span>
                </div>
              </button>
            </div>

            {safetyChoice === "yes-or-unsure" && (
              <div className="mt-4 rounded-xl bg-[#FDF5F3] border border-[#F5D3CA] px-4 py-3 text-xs text-[#7C2D12] leading-relaxed">
                Because a care, telecare, medical alert or critical line may be
                involved, we recommend using our assisted support path rather
                than resetting critical equipment. For emergencies, call 999.
              </div>
            )}

            {safetyChoice === "no-none" && (
              <div className="mt-4 rounded-xl bg-[#F5F8FC] border border-gray-200/80 px-4 py-3 text-xs text-gray-600 leading-relaxed">
                No care or safety dependency selected. You can proceed to log a
                standard fault report &mdash; a case reference logs your report
                and does not guarantee a repair date.
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="what-happens-next"
        aria-label="After you report"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT HAPPENS NEXT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              After you report
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Honest about what a report is &mdash; and isn&apos;t.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {AFTER_REPORT_CARDS.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Reporting a fault, answered"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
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
              Reporting a fault, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Ready to report?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Start with the safety check, then give us the details.
                    You&apos;ll get a case reference to follow your report.
                  </p>

                  <Link
                    href="#safety-first"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Start a report</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/1.png"
                  alt="Network diagnostics team monitoring charts and fault telemetry"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {FAULT_FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;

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
                      onClick={() => handleToggleFaq(item.id)}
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

      <section
        aria-label="Related pages"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                KEEP EXPLORING
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
              Related pages
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FAULT_RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {page.title}
                </span>

                <ArrowRight className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Report a fault, safely"
        className="w-full bg-white pt-20 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#0D3B66] via-[#092C4E] to-[#061E36] text-white rounded-3xl px-6 py-12 sm:px-12 sm:py-14 overflow-hidden shadow-lg">
            <div
              className="pointer-events-none select-none hidden sm:block absolute -bottom-32 -right-24 w-[380px] h-[380px] rounded-full border border-white/10"
              aria-hidden="true"
            />

            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <span className="h-[2px] w-7 bg-[#F5B82E]" />
                <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                  WE&apos;LL LOOK INTO IT
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Report a fault, safely
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Start with the safety check, see if it&apos;s a known issue, and
                send us the details for a case reference. If you rely on your
                line for care, use the assisted path &mdash; we won&apos;t ask
                you to reset a critical line, and for emergencies you should
                call 999.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#safety-first"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Start a report</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Contact support</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                A report gives a case reference, not a promised fix &mdash; and
                this isn&apos;t an emergency service.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
