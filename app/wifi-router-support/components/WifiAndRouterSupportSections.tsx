"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus, X } from "lucide-react";

type WifiSafetyChoice = "no-none" | "yes-or-unsure";

interface WifiFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface WifiRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const WIFI_FAQ_ITEMS: readonly WifiFaqItem[] = [
  {
    id: "my-wifi-is-weak-in-some-rooms-is-that-a-fault",
    question: "My Wi-Fi is weak in some rooms \u2014 is that a fault?",
    answer:
      "Usually not \u2014 it\u2019s often a coverage issue. Try the placement and interference tips, and consider mesh or extenders for larger homes. If a wired device also has no internet, that points to the service instead.",
  },
  {
    id: "should-i-factory-reset-my-router",
    question: "Should I factory reset my router?",
    answer:
      "Only if recommended for your specific model and never if a care alarm, telecare device or critical line depends on the connection. A factory reset can wipe custom settings and require re-setup.",
  },
  {
    id: "what-are-my-routers-login-details",
    question: "What are my router\u2019s login details?",
    answer:
      "Check the label on your router or the official setup guide for your model rather than guessing default credentials, and avoid changing security settings unless you know how they affect connected devices.",
  },
  {
    id: "can-you-fix-my-router-remotely",
    question: "Can you fix my router remotely?",
    answer:
      "We don\u2019t make unverified remote changes or rely on reset recipes here. We provide general guidance, point to your model\u2019s official guide, and help check whether an issue is Wi-Fi or service-related.",
  },
  {
    id: "i-rely-on-my-phone-line-for-care-anything-i-should-avoid",
    question:
      "I rely on my phone line for care \u2014 anything I should avoid?",
    answer:
      "Avoid unplugging, power-cycling or factory-resetting equipment that supports care alarms, telecare, medical alerts or emergency backup lines. Use the assisted path and call 999 in an emergency.",
  },
  {
    id: "will-i-ever-get-perfect-wifi-everywhere",
    question: "Will I ever get perfect Wi-Fi everywhere?",
    answer:
      "Wireless signals naturally weaken with distance, walls, floors and interference. Router placement, wired connections where possible, and appropriate mesh or extender coverage help improve consistency.",
  },
] as const;

const WIFI_RELATED_PAGES: readonly WifiRelatedPageItem[] = [
  { title: "Improve my Wi-Fi", href: "/change-wi-fi-channel" },
  { title: "Help & Troubleshooting", href: "/help-centre-faqs" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Phone & Router Setup", href: "/phone-router-setup" },
  { title: "Connected Home Bundle", href: "/connected-home-bundle" },
  { title: "Contact Support", href: "/contact-us" },
] as const;

export default function WifiAndRouterSupportSections() {
  const [safetyChoice, setSafetyChoice] = useState<WifiSafetyChoice | null>(
    null,
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "my-wifi-is-weak-in-some-rooms-is-that-a-fault",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Wi-Fi and router support sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 lg:gap-20 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#safety-first"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety first
            </Link>
            <Link
              href="#faqs"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Wi-Fi or service?
            </Link>
            <Link
              href="/change-wi-fi-channel"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Improve Wi-Fi
            </Link>
            <Link
              href="/phone-router-setup"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Your router
            </Link>
            <Link
              href="/security-online-safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Security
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
        id="safety-first"
        aria-label="Before you change anything"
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
              Before you change anything
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Some fixes involve restarting or unplugging equipment. If someone
              relies on the line, that isn&apos;t safe to do blindly.
            </p>
          </div>

          <div
            id="get-started"
            className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs"
          >
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] mb-4 leading-snug">
              Does anyone rely on the phone line for care or safety (care alarm,
              telecare), or is this about power?
            </h3>

            <div
              role="radiogroup"
              aria-label="Care alarm, telecare or power check"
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
                Do not unplug, power-cycle or reset equipment supporting care
                alarms, telecare, medical alerts or critical lines. Use the
                assisted support path, and call 999 in an emergency.
              </div>
            )}

            {safetyChoice === "no-none" && (
              <div className="mt-4 rounded-xl bg-[#F5F8FC] border border-gray-200/80 px-4 py-3 text-xs text-gray-600 leading-relaxed">
                No care or safety dependency selected. You can review the Wi-Fi
                and router guidance below or check whether an issue is Wi-Fi or
                service-related.
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Wi-Fi & router, answered"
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
              Wi-Fi &amp; router, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Let&apos;s improve things
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Start with the safety check, work out if it&apos;s Wi-Fi or
                    the service, then use the tips or the right route.
                  </p>

                  <Link
                    href="#safety-first"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Get started</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/3.png"
                  alt="Wireless Wi-Fi signal coverage visualised over an evening city skyline"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {WIFI_FAQ_ITEMS.map((item) => {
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
            {WIFI_RELATED_PAGES.map((page) => (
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
        aria-label="Get your Wi-Fi working better"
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
                  BETTER WI-FI
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Get your Wi-Fi working
                <br />
                better
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Start with the safety check, work out whether it&apos;s Wi-Fi or
                the service, and follow the general guidance or your
                model&apos;s official guide. If you rely on your line for care,
                use the assisted path &mdash; and for emergencies, call 999.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#safety-first"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Get started</span>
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
                General guidance plus your model&apos;s official guide &mdash;
                no default logins, no reset recipe, and no remote changes here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
