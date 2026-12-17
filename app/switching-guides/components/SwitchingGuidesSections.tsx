"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUp,
  Calendar,
  Clock,
  CornerDownLeft,
  Home,
  Info,
  Mail,
  Phone,
} from "lucide-react";

interface ScenarioCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SwitchStepCardItem {
  readonly stepLabel: string;
  readonly badgeClass: string;
  readonly title: string;
  readonly description: string;
}

interface NumberServiceCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface TimingCostCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SwitchingFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface SwitchingRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const SCENARIO_CARDS: readonly ScenarioCardItem[] = [
  {
    id: "switching-provider",
    icon: CornerDownLeft,
    title: "Switching provider",
    description:
      "Moving from one broadband provider to another at the same address. One Touch Switch applies to eligible switches \u2014 the focus of this page.",
  },
  {
    id: "moving-home",
    icon: Home,
    title: "Moving home",
    description:
      "Taking your service to a new address. That\u2019s a house move, not a switch \u2014 see Moving Home.",
  },
  {
    id: "upgrading-with-one-provider",
    icon: ArrowUp,
    title: "Upgrading with one provider",
    description:
      "Changing plan while staying with the same provider isn\u2019t a switch \u2014 see Change My Plan.",
  },
] as const;

const ONE_TOUCH_STEP_CARDS: readonly SwitchStepCardItem[] = [
  {
    stepLabel: "Step 1",
    badgeClass: "bg-[#E6EFFA] text-[#1D4ED8]",
    title: "You contact your new provider",
    description:
      "You ask your chosen new provider to switch you. You don\u2019t need to contact your old provider to cancel \u2014 the process handles it.",
  },
  {
    stepLabel: "Step 2",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
    title: "You get switching information",
    description:
      "Before you commit, you\u2019re given clear information \u2014 what\u2019s changing, any implications for your current service, and any charges your old provider may apply.",
  },
  {
    stepLabel: "Step 3",
    badgeClass: "bg-[#DCFCE7] text-[#15803D]",
    title: "You give informed consent",
    description:
      "You confirm you want to go ahead, having seen the information. Only then does the switch proceed \u2014 it isn\u2019t done without your say-so.",
  },
  {
    stepLabel: "Step 4",
    badgeClass: "bg-[#E6EFFA] text-[#1D4ED8]",
    title: "The switch is arranged",
    description:
      "Your new and old providers coordinate the switch behind the scenes, and a date is agreed with you \u2014 not guessed.",
  },
  {
    stepLabel: "Step 5",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
    title: "Activation is confirmed",
    description:
      "Your new service starts and your old one stops. Activation is confirmed to you \u2014 a date in a plan isn\u2019t the same as a confirmed activation.",
  },
  {
    stepLabel: "Step 6",
    badgeClass: "bg-[#DCFCE7] text-[#15803D]",
    title: "You check it works",
    description:
      "Once live, test your service \u2014 and if you have voice, check it with an ordinary (non-999) call.",
  },
] as const;

const NUMBER_SERVICE_CARDS: readonly NumberServiceCardItem[] = [
  {
    id: "your-phone-number",
    icon: Phone,
    title: "Your phone number",
    description:
      "If you have a phone number, it can often transfer as part of the switch \u2014 but it isn\u2019t automatic, and eligibility is checked. See Keep My Number.",
  },
  {
    id: "email-and-add-ons",
    icon: Mail,
    title: "Email & add-ons",
    description:
      "Services linked to your old provider \u2014 like a provider email address or TV add-ons \u2014 may stop when you switch. Check what you rely on first.",
  },
  {
    id: "care-and-critical-lines",
    icon: AlertTriangle,
    title: "Care & critical lines",
    description:
      "If anything relies on your line for care or telecare, plan the switch carefully so cover stays in place. Tell your providers.",
  },
] as const;

const TIMING_COST_CARDS: readonly TimingCostCardItem[] = [
  {
    id: "indicative-vs-confirmed-dates",
    icon: Clock,
    title: "Indicative vs confirmed dates",
    description:
      "An early, indicative date is a guide \u2014 it isn\u2019t a confirmed activation date. A confirmed date is one agreed with you as part of your switch. We won\u2019t present a guess as a promise.",
  },
  {
    id: "possible-charges",
    icon: Calendar,
    title: "Possible charges",
    description:
      "If you\u2019re in a minimum term, your old provider may apply early-exit charges. You\u2019ll be told about any charges before you commit, so you can decide \u2014 we don\u2019t state another provider\u2019s figures here.",
  },
] as const;

const SWITCHING_FAQ_ITEMS: readonly SwitchingFaqItem[] = [
  {
    id: "what-is-one-touch-switch",
    question: "What is One Touch Switch?",
    answer:
      "It\u2019s the UK process for eligible broadband switches where your new provider leads the switch. You contact them, get clear information, give informed consent, and the providers coordinate \u2014 so you don\u2019t cancel your old service yourself.",
  },
  {
    id: "do-i-cancel-my-old-provider-myself",
    question: "Do I cancel my old provider myself?",
    answer:
      "No. For eligible switches under One Touch Switch, your new provider coordinates the switch with your current provider so you don\u2019t have to cancel with your old provider directly.",
  },
  {
    id: "is-an-early-date-the-date-it-will-actually-happen",
    question: "Is an early date the date it\u2019ll actually happen?",
    answer:
      "Not necessarily. An early indicative date is only a guide; your activation date is confirmed once agreed with you as part of arranging the switch.",
  },
  {
    id: "will-i-keep-my-phone-number",
    question: "Will I keep my phone number?",
    answer:
      "Often yes, when eligible, though number transfer isn\u2019t automatic and depends on eligibility checks and how your voice service is provided.",
  },
  {
    id: "could-i-be-charged-to-switch",
    question: "Could I be charged to switch?",
    answer:
      "Your current provider may apply early-exit charges if you are still inside a minimum contract term. You should be given clear information about any applicable charges before giving informed consent.",
  },
  {
    id: "does-this-page-start-a-switch",
    question: "Does this page start a switch?",
    answer:
      "No. This guide explains the switching process for information only \u2014 nothing on this page places an order, contacts a provider, ports a number or books an engineer.",
  },
] as const;

const SWITCHING_RELATED_PAGES: readonly SwitchingRelatedPageItem[] = [
  { title: "Switch to Zoiko", href: "/switch-to-zoiko" },
  { title: "Moving Home", href: "/moving-home" },
  { title: "Keep My Number", href: "/keep-my-number" },
  { title: "Customer FAQs", href: "/help-centre-faqs" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Installation & Set-up", href: "/installation-setup-guides" },
] as const;

export default function SwitchingGuidesSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "what-is-one-touch-switch",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Switching guide sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#switch-move-or-upgrade"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Switch, move or upgrade?
            </Link>
            <Link
              href="#how-it-works"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Step by step
            </Link>
            <Link
              href="#numbers-and-services"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Numbers &amp; services
            </Link>
            <Link
              href="#dates-and-charges"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Dates &amp; charges
            </Link>
            <Link
              href="#safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety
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
        id="switch-move-or-upgrade"
        aria-label="Which one are you doing?"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-5xl mx-auto mb-12 bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                General information &mdash; not a switch request
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page explains how switching works so you can decide. It
                doesn&apos;t place an order, contact your current provider,
                transfer a number or book an engineer, and it isn&apos;t a
                record of consent. When you&apos;re ready, you start a switch
                with your chosen new provider &mdash; see Switch to Zoiko.
                Details and any charges depend on your providers and contracts;
                we don&apos;t state figures here.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SWITCH, MOVE OR UPGRADE?
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Which one are you doing?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              These are different things with different processes &mdash; it
              helps to know which applies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SCENARIO_CARDS.map((card) => {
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
        id="how-it-works"
        aria-label="How One Touch Switch works"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                STEP BY STEP
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How One Touch Switch works
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The UK&apos;s switching process is designed so your new provider
              does the work. Here&apos;s what happens.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ONE_TOUCH_STEP_CARDS.map((step) => (
              <div
                key={step.stepLabel}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold px-2.5 py-1 rounded-md mb-4 ${step.badgeClass}`}
                  >
                    {step.stepLabel}
                  </span>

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

          <p className="text-center text-[11px] text-gray-500 mt-6 max-w-2xl mx-auto leading-relaxed">
            This describes the general process. It doesn&apos;t mean a switch
            has started for you, or that any provider has been contacted.
          </p>
        </div>
      </section>

      <section
        id="numbers-and-services"
        aria-label="Your number and linked services"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                NUMBERS &amp; SERVICES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Your number and linked services
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A switch can affect more than your broadband &mdash; worth
              understanding before you decide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NUMBER_SERVICE_CARDS.map((card) => {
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
        id="dates-and-charges"
        aria-label="Timing and costs, honestly"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                DATES &amp; CHARGES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Timing and costs, honestly
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Two things people often misunderstand about switching.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {TIMING_COST_CARDS.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-4 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-1.5 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="safety"
        aria-label="Switching with a care alarm, telecare or digital voice"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF4F2] border border-[#F3C6BE] border-l-4 border-l-[#DC2626] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FCE3DE] text-[#B93829] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7F1D1D] leading-snug">
                Switching with a care alarm, telecare or digital voice
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7F1D1D]/85 leading-relaxed">
                If anyone relies on the phone line for care or emergencies, plan
                your switch so cover stays in place, and tell both providers. A
                digital phone may not work in a power cut &mdash; keep a charged
                mobile, and for emergencies call 999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Ready to switch to Zoiko?"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-5 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <CornerDownLeft className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-2.5">
              <div>
                <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  Ready to switch to Zoiko?
                </h2>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mt-1">
                  When you&apos;ve weighed it up, you can start a switch with us
                  &mdash; we&apos;ll check availability, arrange the One Touch
                  Switch, and confirm what applies. Starting a switch there is a
                  request; it isn&apos;t completed until it&apos;s confirmed and
                  activated.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/switch-to-zoiko"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-4 py-2.5 rounded-xl transition-colors group"
                >
                  <span>Switch to Zoiko</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="/check-availability"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F5F8FC] text-[#0E2F52] border border-gray-200 font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>Check availability</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="How switching works, answered"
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
              How switching works, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Thinking of switching?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Understand the process here, then start a switch with your
                    chosen provider when you&apos;re ready. Don&apos;t cancel
                    your old provider yourself.
                  </p>

                  <Link
                    href="/switch-to-zoiko"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Switch to Zoiko</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-1"
                    >
                      &rarr;
                    </span>
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/switching/1.png"
                  alt="Team meeting around a conference table reviewing network switching data on screens"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {SWITCHING_FAQ_ITEMS.map((item) => {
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
                          <span className="text-xs font-bold leading-none">
                            &times;
                          </span>
                        ) : (
                          <span className="text-sm font-bold leading-none">
                            +
                          </span>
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
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            {SWITCHING_RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {page.title}
                </span>

                <span
                  aria-hidden="true"
                  className="text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Know how switching works"
        className="w-full bg-white text-white font-sans antialiased overflow-x-hidden pt-10 pb-20 px-4 sm:px-6 lg:px-8"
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
                  UNDERSTAND, THEN DECIDE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Know how switching works
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                One Touch Switch lets your new provider lead the switch, so you
                don&apos;t cancel your old one and you keep your number where
                eligible. When you&apos;re ready, start a switch with your
                chosen provider &mdash; an early date is a guide, not a promise,
                and nothing here starts anything.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/switch-to-zoiko"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Switch to Zoiko</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>How it works</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                General information only &mdash; no order, no provider
                contacted, no number ported, no engineer booked. For
                emergencies, call 999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
