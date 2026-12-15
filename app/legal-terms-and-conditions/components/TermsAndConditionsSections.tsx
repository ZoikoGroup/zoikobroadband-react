"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, CreditCard, FileText, Info, Plus, X } from "lucide-react";

interface TopicPillItem {
  readonly id: string;
  readonly label: string;
}

interface TermSummaryItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}

interface VersionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface TermsFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface TermsRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const TOPIC_PILLS: readonly TopicPillItem[] = [
  { id: "about-these-terms", label: "About these terms" },
  { id: "your-contract-and-minimum-term", label: "Your contract" },
  { id: "prices-billing-and-payment", label: "Prices & payment" },
  { id: "service-availability-and-speeds", label: "Service & speeds" },
  { id: "equipment", label: "Equipment" },
  { id: "using-the-service", label: "Using the service" },
  { id: "phone-digital-voice-and-emergency-calls", label: "Phone & 999" },
  { id: "changes-to-these-terms-and-prices", label: "Changes" },
  { id: "cancelling-and-leaving", label: "Cancelling" },
  { id: "complaints-and-independent-resolution", label: "Complaints" },
  { id: "our-liability", label: "Liability" },
  { id: "your-privacy-and-data", label: "Privacy" },
  { id: "governing-law", label: "Governing law" },
] as const;

const TERM_SUMMARIES: readonly TermSummaryItem[] = [
  {
    id: "about-these-terms",
    title: "About these terms",
    summary:
      "These terms set out the agreement between you and Zoiko for the services you take. They apply alongside any service-specific or product terms, and your quote or order confirmation. Residential and business terms can differ \u2014 the ones that apply depend on what you ordered.",
  },
  {
    id: "your-contract-and-minimum-term",
    title: "Your contract & minimum term",
    summary:
      "Your order confirmation sets out your service details, start date and any minimum period. Check your contract summary and full terms for exact renewal, notice and end-of-term rules.",
  },
  {
    id: "prices-billing-and-payment",
    title: "Prices, billing & payment",
    summary:
      "Charges, billing cycles, VAT where applicable and payment methods are set out in your plan details and full terms. Missed or late payments can affect account status or services as explained in the full terms.",
  },
  {
    id: "service-availability-and-speeds",
    title: "Service, availability & speeds",
    summary:
      "Service availability and line or wireless speeds depend on location, network infrastructure, line characteristics and setup. Estimated speeds are a guide rather than a guaranteed speed in every circumstance.",
  },
  {
    id: "equipment",
    title: "Equipment",
    summary:
      "The full terms explain whether equipment such as a router or hub is provided on loan, rented or supplied, along with return expectations, care responsibilities and fault handling.",
  },
  {
    id: "using-the-service",
    title: "Using the service (acceptable & fair use)",
    summary:
      "You agree to use services lawfully and responsibly without harming the network, other users or security. Acceptable and fair use rules set out restrictions and how misuse is handled.",
  },
  {
    id: "phone-digital-voice-and-emergency-calls",
    title: "Phone, digital voice & emergency calls",
    summary:
      "Digital voice services can be affected by power cuts or broadband outages. If anyone relies on your line for care alarms, telecare or emergencies, make sure you have a safe backup such as a charged mobile \u2014 in emergencies, call 999.",
  },
  {
    id: "changes-to-these-terms-and-prices",
    title: "Changes to these terms & prices",
    summary:
      "Where terms or charges change, the full terms explain when notice is given, how changes take effect and any rights that apply to your contract.",
  },
  {
    id: "cancelling-and-leaving",
    title: "Cancelling & leaving",
    summary:
      "Cancellation windows, switching steps, notice periods and any early termination or remaining balance rules are detailed in the full terms and your contract.",
  },
  {
    id: "complaints-and-independent-resolution",
    title: "Complaints & independent resolution",
    summary:
      "If something goes wrong, you can raise a complaint with us first so we can put it right, and follow the escalation and independent resolution steps set out in our complaints process.",
  },
  {
    id: "our-liability",
    title: "Our liability",
    summary:
      "The full terms set out where we are responsible and where liability is excluded or limited, within what the law allows.",
  },
  {
    id: "your-privacy-and-data",
    title: "Your privacy & data",
    summary:
      "How we collect, use and protect personal data and cookies is explained in our Privacy Notice and Cookie Policy & Settings, alongside the full terms.",
  },
  {
    id: "governing-law",
    title: "Governing law",
    summary:
      "The full terms state which laws govern the agreement and where disputes can be brought.",
  },
] as const;

const VERSION_CARDS: readonly VersionCardItem[] = [
  {
    id: "dated-and-numbered",
    icon: FileText,
    title: "Dated & numbered",
    description:
      "The full terms carry a version and an \u201cupdated\u201d date, so you can see which applies and when it last changed.",
  },
  {
    id: "applies-from-order",
    icon: Clock,
    title: "Applies from order",
    description:
      "The version in force when you placed your order governs your service, unless a later change applies as the terms allow.",
  },
  {
    id: "always-available",
    icon: CreditCard,
    title: "Always available",
    description:
      "You can read or download the current full terms at any time, and we\u2019ll point you to the version relevant to you if you ask.",
  },
] as const;

const TERMS_FAQ_ITEMS: readonly TermsFaqItem[] = [
  {
    id: "are-these-summaries-the-actual-terms",
    question: "Are these summaries the actual terms?",
    answer:
      "No. They\u2019re plain-English summaries to help you understand the main areas. The full terms and conditions, any service-specific terms, and your contract are what apply \u2014 where they differ from these summaries, they take precedence.",
  },
  {
    id: "which-version-of-the-terms-applies-to-me",
    question: "Which version of the terms applies to me?",
    answer:
      "The version governing your service is generally the one in force when you placed your order, unless a later update applies under the terms and your contract.",
  },
  {
    id: "do-business-and-residential-terms-differ",
    question: "Do business and residential terms differ?",
    answer:
      "Yes, residential and business terms can differ depending on what you ordered and how the service is used. Check your order confirmation and the relevant full terms.",
  },
  {
    id: "where-do-i-find-prices-minimum-term-or-charges",
    question: "Where do I find prices, minimum term or charges?",
    answer:
      "Your quote, order confirmation and the full terms set out applicable prices, minimum term length, VAT details and any specific charges.",
  },
  {
    id: "how-do-i-complain-or-escalate",
    question: "How do I complain or escalate?",
    answer:
      "Start by contacting support so we can look into the issue directly. If a complaint remains unresolved, you can follow our published complaint handling and escalation routes.",
  },
  {
    id: "is-this-legal-advice",
    question: "Is this legal advice?",
    answer:
      "No. These summaries are provided for general understanding only and do not constitute legal advice. Consider independent advice if you need advice on your rights or obligations.",
  },
] as const;

const TERMS_RELATED_PAGES: readonly TermsRelatedPageItem[] = [
  { title: "Privacy Notice", href: "/privacy-notice" },
  { title: "Cancellation & End of Contract", href: "/cancellation-end-of-contract" },
  { title: "Bundle Terms & Eligibility", href: "/bundle-terms-elligibility" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Security & Online Safety", href: "/security-online-safety" },
  { title: "Cookie Policy & Settings", href: "/cookies-policy" },
] as const;

export default function TermsAndConditionsSections() {
  const [openTopicId, setOpenTopicId] = useState<string | null>(
    "about-these-terms",
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "are-these-summaries-the-actual-terms",
  );

  const handleSelectTopicPill = (id: string) => {
    setOpenTopicId(id);
    const target = document.getElementById(`topic-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const handleToggleTopic = (id: string) => {
    setOpenTopicId((prev) => (prev === id ? null : id));
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Terms and conditions sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-8 sm:gap-14 lg:gap-20 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#summaries"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              The summaries
            </Link>
            <Link
              href="#version-and-updates"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Version &amp; updates
            </Link>
            <Link
              href="#not-legal-advice"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Not legal advice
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
        aria-label="A plain-English guide — the full terms prevail"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A plain-English guide &mdash; the full terms prevail
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page summarises the main areas of our terms so they&apos;re
                easier to understand. It isn&apos;t the contract itself, it
                isn&apos;t legal advice, and it doesn&apos;t set out every
                clause or figure. Where a summary and the full terms differ, the
                full terms and your contract apply &mdash; and the version that
                governs you is the one in force when you placed your order.
                Business terms may differ from residential terms.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="summaries"
        aria-label="What our terms cover"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                THE SUMMARIES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What our terms cover
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Jump to a topic. Each is a short, plain-English summary &mdash;
              the full terms set out the detail.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto mb-9">
            {TOPIC_PILLS.map((pill) => {
              const isSelected = openTopicId === pill.id;

              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => handleSelectTopicPill(pill.id)}
                  className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#EEF4FA] text-[#0E2F52] border border-[#0A3A66]/40"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300 hover:text-[#0E2F52]"
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {TERM_SUMMARIES.map((item) => {
              const isOpen = openTopicId === item.id;

              return (
                <div
                  key={item.id}
                  id={`topic-${item.id}`}
                  className={`rounded-2xl transition-all ${
                    isOpen
                      ? "bg-white border border-[#F59E0B]/70 border-l-4 border-l-[#F5B82E] shadow-xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => handleToggleTopic(item.id)}
                    className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                      {item.title}
                    </span>

                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#0A3A66] text-white"
                          : "bg-[#EEF4FA] text-[#0A3A66]"
                      }`}
                    >
                      {isOpen ? (
                        <X className="w-3 h-3 stroke-[2.5]" />
                      ) : (
                        <Plus className="w-3 h-3 stroke-[2.5]" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-4.5 pt-0.5 text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {item.summary}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <p className="text-center text-[11px] text-gray-500 mt-5 max-w-2xl mx-auto leading-relaxed">
            These are summaries to aid understanding. The full terms and
            conditions, service-specific terms and your contract are what apply
            &mdash; where they differ from this page, they take precedence.
          </p>
        </div>
      </section>

      <section
        id="version-and-updates"
        aria-label="Which version applies to you"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                VERSION &amp; UPDATES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Which version applies to you
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed mb-5">
              Terms are versioned and dated. The version that governs your
              service is the one in force when you ordered &mdash; not
              necessarily what&apos;s shown today.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200/90 px-4 py-1.5 text-xs font-bold text-[#0E2F52]">
              <Clock className="w-3.5 h-3.5 text-[#0A3A66]" />
              <span>Full terms are dated and version-controlled</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERSION_CARDS.map((card) => {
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
        id="not-legal-advice"
        aria-label="This isn't legal advice"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-4 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <FileText className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                This isn&apos;t legal advice
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                The summaries on this page are for general understanding only
                and don&apos;t constitute legal advice. If you need advice about
                your rights or obligations, consider taking independent advice.
                For the authoritative detail, always read the full terms and
                conditions, any service-specific terms, and your contract.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Terms, answered"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
              Terms, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Need the full detail?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    These summaries point to the authoritative terms. Read or
                    download the full terms for the exact wording, or ask us.
                  </p>

                  <Link
                    href="/terms-conditions"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>View full terms</span>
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
                  src="/Images/terms/1.png"
                  alt="Person reviewing a digital checklist on a tablet with a glowing security shield nearby"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {TERMS_FAQ_ITEMS.map((item) => {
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
        className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
            {TERMS_RELATED_PAGES.map((page) => (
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
        aria-label="Read the full terms"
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
                  THE AUTHORITATIVE DETAIL
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Read the full terms
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                These summaries help you understand the main areas. For the
                exact wording &mdash; the version that governs your service
                &mdash; read or download the full terms and conditions. Where
                this page and the full terms differ, the full terms apply.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/terms-conditions"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>View full terms</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#summaries"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Back to summaries</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Summaries only &mdash; not legal advice, and the full terms and
                your contract prevail.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
