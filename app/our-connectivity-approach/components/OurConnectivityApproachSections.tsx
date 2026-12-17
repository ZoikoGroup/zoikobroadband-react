"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Compass,
  FileText,
  Info,
  Layers,
  MapPin,
  Network,
  Plus,
  Shield,
} from "lucide-react";

interface HowItWorksStepItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface RoleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface FibreTypeCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CoverageOrderCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ReliabilityCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ApproachFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface ApproachRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const HOW_IT_WORKS_STEPS: readonly HowItWorksStepItem[] = [
  {
    id: "step-1-access-network",
    icon: Network,
    title: "1 \u00b7 The access network",
    description:
      "Physical fibre and copper, built and maintained by access-network operators. This infrastructure decides what technologies can physically reach a property.",
  },
  {
    id: "step-2-wholesale-product",
    icon: Layers,
    title: "2 \u00b7 The wholesale product",
    description:
      "Access is made available to providers as wholesale products (for example, full fibre or SOGEA). These define what a provider can offer over that infrastructure.",
  },
  {
    id: "step-3-zoiko-provider",
    icon: FileText,
    title: "3 \u00b7 Zoiko, your provider",
    description:
      "We bring it together as a retail service, set you up, bill you and support you. The role we can evidence is as your provider \u2014 not as the owner of the physical network.",
  },
] as const;

const ROLE_CARDS: readonly RoleCardItem[] = [
  {
    id: "access-network-operator",
    icon: Network,
    title: "Access-network operator",
    description:
      "Builds and runs the physical fibre/copper to areas and premises. Whether infrastructure reaches your property is decided here.",
  },
  {
    id: "wholesale-supplier",
    icon: Layers,
    title: "Wholesale supplier",
    description:
      "Turns that access into products providers can sell. This sets what services are technically possible on the infrastructure that\u2019s there.",
  },
  {
    id: "zoiko-retailer",
    icon: FileText,
    title: "Zoiko, the retailer",
    description:
      "Chooses products to offer, sells and supports them, and handles your account. What we can actually offer you depends on the two roles above at your address.",
  },
] as const;

const FIBRE_TYPE_CARDS: readonly FibreTypeCardItem[] = [
  {
    id: "full-fibre-fttp",
    icon: Plus,
    title: "Full fibre (FTTP)",
    description:
      "Fibre all the way to the premises, typically the highest and most consistent speeds \u2014 where it\u2019s been built to your address.",
  },
  {
    id: "part-fibre-sogea-fttc",
    icon: Compass,
    title: "Part fibre (SOGEA/FTTC)",
    description:
      "Fibre to the street cabinet, then copper to you \u2014 dependable where full fibre isn\u2019t available yet. It isn\u2019t full fibre, and we won\u2019t call it that.",
  },
  {
    id: "decided-per-premises",
    icon: MapPin,
    title: "Decided per premises",
    description:
      "Which type reaches you is a property-level question and can differ between neighbours. See Fibre Explained for the detail \u2014 and check your address for a real result.",
  },
] as const;

const COVERAGE_ORDER_CARDS: readonly CoverageOrderCardItem[] = [
  {
    id: "predicted-coverage",
    icon: Compass,
    title: "Predicted coverage",
    description:
      "General, area-level estimates of where technologies are or may be available. Useful context \u2014 but a guide, not a confirmation for your property.",
  },
  {
    id: "exact-orderability",
    icon: MapPin,
    title: "Exact orderability",
    description:
      "What can actually be delivered and ordered at your specific premises, confirmed by a property-level check. This is the figure to rely on.",
  },
  {
    id: "why-they-differ",
    icon: Info,
    title: "Why they differ",
    description:
      "Neighbouring homes can differ, and build status changes. \u201cAvailable in your area\u201d doesn\u2019t guarantee your address \u2014 only a premises check confirms it.",
  },
] as const;

const RELIABILITY_CARDS: readonly ReliabilityCardItem[] = [
  {
    id: "built-to-be-dependable",
    icon: Shield,
    title: "Built to be dependable",
    description:
      "Fibre-based services are designed for consistency. We aim for a reliable experience \u2014 without pretending any service is immune to faults or outages.",
  },
  {
    id: "no-perfect-uptime-claims",
    icon: CheckCircle2,
    title: "No perfect-uptime claims",
    description:
      "We don\u2019t promise 100% uptime or quote a service-level figure here. Any specific commitment lives in your contract and service terms, not in marketing copy.",
  },
  {
    id: "when-things-go-wrong",
    icon: FileText,
    title: "When things go wrong",
    description:
      "We publish honest status and faults information rather than hide issues. See Service Status and Broadband Troubleshooting if something isn\u2019t right.",
  },
] as const;

const APPROACH_FAQ_ITEMS: readonly ApproachFaqItem[] = [
  {
    id: "does-zoiko-own-broadband-network",
    question: "Does Zoiko own the broadband network?",
    answer:
      "We describe our role as your provider \u2014 selling, setting up and supporting your service. We don\u2019t claim to own or operate the physical access network; that\u2019s built and run by access-network operators, with access made available through wholesale products.",
  },
  {
    id: "if-available-in-my-area-can-i-order",
    question:
      "If it\u2019s \u201cavailable in my area\u201d, can I definitely order it?",
    answer:
      "Not necessarily. Area-level coverage is a general guide, whereas what can actually be delivered and ordered depends on your exact premises and live availability checks at your address.",
  },
  {
    id: "is-sogea-full-fibre",
    question: "Is SOGEA full fibre?",
    answer:
      "No. SOGEA is part fibre \u2014 fibre to the street cabinet and copper from the cabinet to your premises \u2014 rather than full fibre (FTTP) all the way to the premises.",
  },
  {
    id: "can-you-guarantee-broadband-never-goes-down",
    question: "Can you guarantee my broadband will never go down?",
    answer:
      "We don\u2019t promise 100% uptime or claim any service is immune to faults or outages. Any specific service terms live in your contract, and we publish status and troubleshooting guidance if issues occur.",
  },
  {
    id: "what-happens-to-phone-and-999-digital-service",
    question: "What happens to my phone and 999 on a digital service?",
    answer:
      "A digital voice service runs through your router and needs power and broadband, so it may not work during a power cut or outage, including for 999. Keep a charged mobile as a backup, let us know if you rely on telecare or medical alarms, and call 999 in an emergency.",
  },
  {
    id: "does-reading-this-confirm-anything-about-address",
    question: "Does reading this confirm anything about my address?",
    answer:
      "No. This page is a general explainer of how connectivity works; checking your exact address is the only way to confirm what can be delivered and ordered at your property.",
  },
] as const;

const APPROACH_RELATED_PAGES: readonly ApproachRelatedPageItem[] = [
  { title: "Fibre Explained", href: "/wired-a-wireless-speed" },
  { title: "Broadband Speed Guide", href: "/which-speed-do-i-need" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Why Choose Zoiko", href: "/why-choose-zoiko" },
  { title: "Service Status & Updates", href: "/check-service-status" },
  { title: "Broadband Troubleshooting", href: "/help-broadband-troubleshooting" },
] as const;

export default function OurConnectivityApproachSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "does-zoiko-own-broadband-network",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Our connectivity approach sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-9 lg:gap-12 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#how-it-fits-together"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              How it works
            </Link>
            <Link
              href="#who-does-what"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Who does what
            </Link>
            <Link
              href="#fibre-types"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Fibre types
            </Link>
            <Link
              href="#coverage-vs-orderability"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Coverage vs orderability
            </Link>
            <Link
              href="#reliability"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Reliability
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
        id="how-it-fits-together"
        aria-label="From the network to your home"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-5xl mx-auto mb-12 bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                An explainer &mdash; not a checker, map or guarantee
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page explains how connectivity works in general. It
                isn&apos;t a live availability check, a network coverage map, a
                technical design pack or a service-level guarantee. It
                doesn&apos;t claim that Zoiko owns the access network, and it
                doesn&apos;t quantify uptime. What can actually be delivered
                &mdash; and ordered &mdash; is confirmed at your exact property.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW IT WORKS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              From the network to your home
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Broadband reaches you through a chain of parts. Here&apos;s the
              journey in three steps.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_IT_WORKS_STEPS.map((step) => {
              const IconComponent = step.icon;

              return (
                <div
                  key={step.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {step.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="who-does-what"
        aria-label="Three different roles"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHO DOES WHAT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Three different roles
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              &ldquo;Coverage&rdquo; can mean different things depending on
              which role you&apos;re talking about. Keeping them separate avoids
              confusion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ROLE_CARDS.map((card) => {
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

          <div className="mt-6 bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Why we&apos;re careful about this
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                We describe our role as your provider &mdash; the part we can
                evidence. We don&apos;t imply we own or operate the physical
                network, and we don&apos;t name supplier relationships or
                partnerships we can&apos;t substantiate. If infrastructure
                doesn&apos;t reach a property, no provider can change that on
                its own.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="fibre-types"
        aria-label="Full fibre and part fibre"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                FIBRE TYPES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Full fibre and part fibre
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The common UK access types, in plain English. Which you can get is
              decided at your exact address.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIBRE_TYPE_CARDS.map((card) => {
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
        id="coverage-vs-orderability"
        aria-label="Predicted coverage isn't the same as what you can order"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                COVERAGE VS ORDERABILITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Predicted coverage isn&apos;t the same as what you can order
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Two honest but different things. Knowing the difference saves
              disappointment.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COVERAGE_ORDER_CARDS.map((card) => {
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
        id="reliability"
        aria-label="How we talk about reliability"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                RELIABILITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How we talk about reliability
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Honestly. No network is perfect, so we&apos;re careful not to
              overclaim.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RELIABILITY_CARDS.map((card) => {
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
        id="safety"
        aria-label="Digital phone, power cuts & 999"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Shield className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Digital phone, power cuts &amp; 999
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Modern connectivity usually means a digital voice service
                through your router, which needs power and broadband &mdash; so
                it may not work in a power cut, including for 999. Keep a
                charged mobile as a backup, and if you rely on your line for
                telecare or a medical alarm, tell us so we can help keep you
                safe. For an emergency, always call 999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="What can actually reach my address?"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-12 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-5 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-2.5">
              <div>
                <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  What can actually reach my address?
                </h2>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mt-1">
                  This page explains the parts. To see what can be delivered and
                  ordered at your home or business &mdash; full fibre, part
                  fibre, or neither &mdash; check your exact address. It&apos;s
                  the only honest way to confirm it.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/check-availability"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-4 py-2.5 rounded-xl transition-colors group"
                >
                  <span>Check Broadband Availability</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="/wired-a-wireless-speed"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F5F8FC] text-[#0E2F52] border border-gray-200 font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>Fibre Explained</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Our approach, answered"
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
              Our approach, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Check your address
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Coverage context is useful, but only a premises check
                    confirms what you can order. Nothing is ordered by checking.
                  </p>

                  <Link
                    href="/check-availability"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>What can I get?</span>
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
                  src="/Images/our/1.png"
                  alt="Technician connecting a yellow fibre optic cable into an indoor wall terminal box"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {APPROACH_FAQ_ITEMS.map((item) => {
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
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            {APPROACH_RELATED_PAGES.map((page) => (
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
        aria-label="See what can reach your address"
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
                  UNDERSTAND, THEN CHECK
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                See what can reach your address
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Now you know how the parts fit together. For what can actually
                be delivered and ordered at your property, check your exact
                address &mdash; the only honest confirmation. Nothing here
                confirms availability or an order.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/check-availability"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check Broadband Availability</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#who-does-what"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Back to the roles</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Evidence-led explainer only &mdash; not a checker, a network
                map, or an uptime guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
