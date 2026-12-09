"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CreditCard,
  Info,
  Plus,
  Shield,
  X,
} from "lucide-react";

interface PricingPrincipleItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SetupStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

interface VoipFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface RelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const PRICING_PRINCIPLES: readonly PricingPrincipleItem[] = [
  {
    id: "priced-per-service",
    icon: CreditCard,
    title: "Priced per service",
    description:
      "Connectivity and voice each have their own price (ex VAT). You'll see them clearly before you order.",
  },
  {
    id: "contract-terms",
    icon: Calendar,
    title: "Contract terms",
    description:
      "Each service's minimum term, renewal and any early-exit terms are shown up front.",
  },
  {
    id: "no-assumed-savings",
    icon: Info,
    title: "No assumed savings",
    description:
      "We don't claim a bundle discount unless it genuinely applies and is set out in your quote.",
  },
  {
    id: "clear-before-you-commit",
    icon: Shield,
    title: "Clear before you commit",
    description:
      "The full picture across any services you choose is confirmed before any order \u2014 no surprises at checkout.",
  },
] as const;

const SETUP_STEPS: readonly SetupStepItem[] = [
  {
    stepNumber: "1",
    title: "Check availability",
    description: "See what can be offered at your address, per service.",
  },
  {
    stepNumber: "2",
    title: "Choose your services",
    description: "Pick broadband, mobile and/or TV \u2014 only what suits you.",
  },
  {
    stepNumber: "3",
    title: "Confirm your order",
    description:
      "We confirm plans, prices (ex VAT) and terms before you commit.",
  },
] as const;

const VOIP_FAQ_ITEMS: readonly VoipFaqItem[] = [
  {
    id: "do-i-have-to-take-both-services",
    question: "Do I have to take both services?",
    answer:
      "No. Connectivity and business voice are shown and priced separately, and you can take either or both \u2014 subject to each being available at your premises.",
  },
  {
    id: "is-there-a-discount-for-bundling",
    question: "Is there a discount for bundling?",
    answer:
      "We do not promise or imply a combined bundle discount unless it genuinely applies and is clearly set out in your quote. Each service is priced ex VAT and confirmed per site.",
  },
  {
    id: "will-business-voice-work-in-a-power-cut",
    question: "Will business voice work in a power cut?",
    answer:
      "Business voice needs power and broadband, so it may not work in a power cut or outage \u2014 including for 999. Keep a backup such as a charged mobile at each site, and never call 999 to test.",
  },
  {
    id: "what-about-lifts-alarms-or-telecare",
    question: "What about lifts, alarms or telecare?",
    answer:
      "Lifts, fire/intruder alarms, telecare, card machines and other equipment can depend on a phone line. Tell us before switching so we can arrange a specialist safety review and avoid migrating anything essential until it's safe.",
  },
  {
    id: "can-we-keep-our-business-numbers",
    question: "Can we keep our business numbers?",
    answer:
      "Yes, subject to a number porting check for your existing numbers and provider compatibility before your switch is confirmed.",
  },
  {
    id: "do-i-need-a-phone-line-for-broadband-or-mobile",
    question: "Do I need a phone line for broadband or mobile?",
    answer:
      "Not necessarily. Full fibre connectivity is checked per premises, and mobile or VoIP options are planned per site \u2014 with existing lines and critical equipment reviewed carefully.",
  },
  {
    id: "how-much-does-it-all-cost",
    question: "How much does it all cost?",
    answer:
      "Costs depend on what is available at your address, how your voice seats are scoped, and which services you choose. All prices are shown ex VAT and confirmed before you commit.",
  },
] as const;

const RELATED_PAGES: readonly RelatedPageItem[] = [
  {
    title: "Check Availability",
    href: "#check-availability",
  },
  {
    title: "Home Broadband Deals",
    href: "/all-broadband-deals",
  },
  {
    title: "Full Fibre (FTTP)",
    href: "/business-full-fibre",
  },
  {
    title: "Home Digital Phone",
    href: "/home-digital-phone",
  },
  {
    title: "Business VoIP",
    href: "/business-voip",
  },
  {
    title: "All Bundles",
    href: "/bundles",
  },
] as const;

export default function BroadbandAndVoipPricingSetupFaqRelated() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "do-i-have-to-take-both-services",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <section
        id="price-and-terms"
        aria-label="How pricing works"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                PRICE &amp; TERMS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              How pricing works
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Honest and separate. We don&apos;t bury costs or imply a saving we
              haven&apos;t set out.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRICING_PRINCIPLES.map((card) => {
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
        aria-label="From check to connected"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                GETTING SET UP
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              From check to connected
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A simple path. A date is only set once your order is confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SETUP_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-[#073763] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center mb-5 shrink-0">
                    {step.stepNumber}
                  </div>

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Business Broadband & VoIP, answered"
        className="w-full bg-[#FFFFFF] py-16 px-4 sm:px-6 lg:px-8"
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
              Business Broadband &amp; VoIP, answered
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
                    Check availability to see what can be offered at your
                    address, per service. You don&apos;t have to take all three
                    &mdash; mix what suits you.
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
                  src="/Images/voip/3.png"
                  alt="Global business broadband and VoIP network connection visual"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {VOIP_FAQ_ITEMS.map((item) => {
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
            {RELATED_PAGES.map((page) => (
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
    </div>
  );
}
