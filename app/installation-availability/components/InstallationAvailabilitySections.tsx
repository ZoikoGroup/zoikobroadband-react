"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calendar,
  Check,
  Clock,
  FileCheck2,
  Home,
  Info,
  PhoneCall,
  Plus,
  Router,
  ShieldAlert,
  Wifi,
  X,
} from "lucide-react";

interface ReadinessBookingItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface InstallMethodCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface WhatAffectsInstallCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AfterOrderStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

interface InstallationFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface RelatedGuideItem {
  readonly title: string;
  readonly href: string;
}

const READINESS_BOOKING_ITEMS: readonly ReadinessBookingItem[] = [
  {
    id: "installation-readiness",
    icon: Check,
    title: "Installation readiness",
    description:
      "Whether a property can be connected, and what method it would need. It\u2019s about feasibility \u2014 not a date, and not a booking.",
  },
  {
    id: "a-booked-appointment",
    icon: Calendar,
    title: "A booked appointment",
    description:
      "An actual date and slot, agreed after you order \u2014 confirmed by our team, not shown on an information page like this one.",
  },
] as const;

const INSTALL_METHOD_CARDS: readonly InstallMethodCardItem[] = [
  {
    id: "self-install",
    icon: Router,
    title: "Self-install",
    description:
      "Where supported, you connect the supplied equipment yourself using the guide for your kit \u2014 often the quickest route.",
  },
  {
    id: "engineer-visit",
    icon: Building2,
    title: "Engineer visit",
    description:
      "Some setups \u2014 especially full fibre to a new property \u2014 need an engineer to bring the connection in and fit equipment. Attendance isn\u2019t assumed; it\u2019s confirmed in your order.",
  },
  {
    id: "assisted-setup",
    icon: PhoneCall,
    title: "Assisted setup",
    description:
      "Prefer help, or have a dependency? We can guide you or arrange support \u2014 especially where a care or safety device is involved.",
  },
] as const;

const WHAT_AFFECTS_INSTALL_CARDS: readonly WhatAffectsInstallCardItem[] = [
  {
    id: "technology",
    icon: Wifi,
    title: "Technology",
    description:
      "Full fibre, part fibre or something else \u2014 what\u2019s available at the address shapes the installation.",
  },
  {
    id: "property-and-access",
    icon: Home,
    title: "Property & access",
    description:
      "The type of building, how the connection reaches it, and whether there\u2019s safe access for any work.",
  },
  {
    id: "permissions",
    icon: FileCheck2,
    title: "Permissions",
    description:
      "Rented homes, flats or managed buildings may need a landlord\u2019s or freeholder\u2019s permission for any work.",
  },
  {
    id: "dependencies",
    icon: AlertTriangle,
    title: "Dependencies",
    description:
      "Care alarms, telecare or critical lines may need a safety review before anything changes.",
  },
] as const;

const AFTER_ORDER_STEPS: readonly AfterOrderStepItem[] = [
  {
    stepNumber: "1",
    title: "Confirm availability",
    description: "We check what can be delivered to your exact property.",
  },
  {
    stepNumber: "2",
    title: "Agree the method",
    description:
      "Self-install or engineer, with any survey or permissions flagged.",
  },
  {
    stepNumber: "3",
    title: "Confirm a date",
    description:
      "A date and slot are agreed with you \u2014 not assumed, and not shown here.",
  },
] as const;

const INSTALLATION_FAQ_ITEMS: readonly InstallationFaqItem[] = [
  {
    id: "can-you-show-me-an-installation-date-now",
    question: "Can you show me an installation date now?",
    answer:
      "No. This page is guidance only \u2014 it doesn\u2019t show a date, slot or lead time. A date is confirmed with you after you order, based on your property and the install method. We won\u2019t imply a date we can\u2019t keep.",
  },
  {
    id: "will-i-need-an-engineer-or-can-i-self-install",
    question: "Will I need an engineer, or can I self-install?",
    answer:
      "Which method applies depends on your property, technology and setup requirements. Whether self-install, an engineer visit or assisted setup applies is confirmed when you order rather than assumed here.",
  },
  {
    id: "does-being-available-mean-it-can-be-installed",
    question: "Does being \u201cavailable\u201d mean it can be installed?",
    answer:
      "Feasibility is decided at the exact premises. Access, building setup, permissions or a survey can still shape what is possible before installation is scheduled.",
  },
  {
    id: "i-rent-live-in-a-flat-does-that-matter",
    question: "I rent / live in a flat \u2014 does that matter?",
    answer:
      "Yes, it can. Rented homes, flats or managed buildings may need landlord or freeholder permission and shared-access arrangements for installation work.",
  },
  {
    id: "how-long-does-installation-take",
    question: "How long does installation take?",
    answer:
      "We don\u2019t state a fixed duration or lead time here because it depends on the property, install method and any survey or scheduling steps agreed with you.",
  },
  {
    id: "what-if-i-use-a-care-alarm-or-telecare",
    question: "What if I use a care alarm or telecare?",
    answer:
      "Tell us before any installation that changes your phone or line. Care alarms, telecare and critical lines may need a safety review and assisted support so nothing essential is left without a safe arrangement.",
  },
] as const;

const RELATED_GUIDES: readonly RelatedGuideItem[] = [
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Installation & Setup", href: "/installation-setup-guides" },
  { title: "Broadband Coverage FAQs", href: "/help-centre-faqs" },
  { title: "Full Fibre (FTTP)", href: "/full-fibre" },
  { title: "Phone & Router Setup", href: "/phone-router-setup" },
  { title: "Emergency Calling Guidance", href: "/emergency-calling-guidance" },
] as const;

export default function InstallationAvailabilitySections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "can-you-show-me-an-installation-date-now",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Installation availability sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 lg:gap-16 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#readiness-vs-booking"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Readiness vs booking
            </Link>
            <Link
              href="#install-methods"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Install methods
            </Link>
            <Link
              href="#what-affects-it"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What affects it
            </Link>
            <Link
              href="#when-you-order"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              When you order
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
        aria-label="Guidance only — not a booking or a guaranteed date"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Guidance only &mdash; not a booking or a guaranteed date
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page explains how installation works in general. It
                isn&apos;t a live availability check, a calendar, or a confirmed
                appointment, and it doesn&apos;t show a date, slot or lead time.
                Installation feasibility is decided at your exact property, and
                any date is agreed when you order &mdash; we won&apos;t imply a
                date or a slot here.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="readiness-vs-booking"
        aria-label="Being ready isn't the same as booked"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                READINESS VS BOOKING
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Being ready isn&apos;t the same as booked
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Two different things people often blur together. Keeping them
              apart avoids broken expectations.
            </p>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {READINESS_BOOKING_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col items-start gap-3 shadow-2xs"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0">
                    <IconComponent className="w-4 h-4 stroke-[2.2]" />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-sm text-[#0E2F52] mb-1 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="install-methods"
        aria-label="How broadband gets installed"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                INSTALL METHODS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How broadband gets installed
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Which applies depends on your property and the technology.
              It&apos;s confirmed in your order &mdash; we won&apos;t promise
              one here.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INSTALL_METHOD_CARDS.map((card) => {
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
        id="what-affects-it"
        aria-label="What affects whether a property can be installed"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT AFFECTS IT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[32px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What affects whether a property can be
              <br />
              installed
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Feasibility is decided at the exact premises. These are the kinds
              of things that matter &mdash; and why a survey is sometimes
              needed.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {WHAT_AFFECTS_INSTALL_CARDS.map((card) => {
              const IconComponent = card.icon;

              return (
                <div
                  key={card.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm text-[#0E2F52] mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#F5F8FC] border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Clock className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                A survey is sometimes needed
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                For some properties, a survey confirms what&apos;s possible
                before an install can be scheduled. That&apos;s part of making
                sure the date we agree is one we can keep &mdash; not a delay we
                hide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Why we don't show a date or a slot here"
        className="w-full bg-[#F5F8FC] py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FFFDF5] border border-[#F5D061] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Clock className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Why we don&apos;t show a date or a slot here
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Showing a date before your order is confirmed would be a guess,
                and a slot depends on your property, the method and real
                scheduling. We won&apos;t imply a lead time or an appointment we
                can&apos;t stand behind. When you order, we confirm the method,
                any survey, and a date that&apos;s agreed with you &mdash; not
                generated on a page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="when-you-order"
        aria-label="What happens after you order"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHEN YOU ORDER
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What happens after you order
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The real steps &mdash; where a date and method are actually
              confirmed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {AFTER_ORDER_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="w-8 h-8 rounded-lg bg-[#073763] text-white font-extrabold text-xs flex items-center justify-center mb-5 shrink-0">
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
        aria-label="If you rely on your line for care or emergencies"
        className="w-full bg-[#F5F8FC] py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FFFDF5] border border-[#F5D061] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldAlert className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                If you rely on your line for care or emergencies
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Tell us before any installation that changes your phone or line.
                Care alarms, telecare and critical lines may need a safety
                review &mdash; we won&apos;t change a line something essential
                depends on until it&apos;s safe, and we&apos;ll arrange assisted
                support where needed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Installation, answered"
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
              Installation, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Ready to get a real answer?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    This page explains installation. To see what can be
                    delivered to your property &mdash; and to start an order
                    where a date is confirmed &mdash; check your address.
                  </p>

                  <Link
                    href="/check-availability"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Check my address</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/21.png"
                  alt="Person working on a laptop with digital network diagnostics and dashboards in an office"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {INSTALLATION_FAQ_ITEMS.map((item) => {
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
        aria-label="Related guides"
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
              Related guides
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RELATED_GUIDES.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {guide.title}
                </span>

                <ArrowRight className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Check what's possible at your property"
        className="w-full bg-white pt-10 pb-20 px-4 sm:px-6 lg:px-8"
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
                  GET A REAL ANSWER
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Check what&apos;s possible at
                <br />
                your property
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                This page explains installation. To see what can be delivered to
                your home or business &mdash; and to start an order where the
                method and date are confirmed &mdash; check your exact address.
                No date or slot is shown here.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/check-availability"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check Broadband Availability</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#install-methods"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>How installation works</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Guidance only &mdash; not a booking, a slot, or a guaranteed
                date.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
