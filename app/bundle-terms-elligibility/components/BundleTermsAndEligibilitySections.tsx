"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  Hourglass,
  Info,
  MapPin,
  PhoneCall,
  Plus,
  Shield,
  TriangleAlert,
  Wifi,
  X,
} from "lucide-react";

interface FourThingCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface EligibilityFactorItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface MaterialTermRow {
  readonly id: string;
  readonly term: string;
  readonly whatItMeans: string;
}

interface VersionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface UnconfirmedOptionItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly linkLabel?: string;
  readonly href?: string;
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

const FOUR_THING_CARDS: readonly FourThingCardItem[] = [
  {
    id: "eligibility-check",
    icon: MapPin,
    title: "Eligibility check",
    description:
      "Whether a bundle can be offered at your address and for your situation. It isn\u2019t a price or an order \u2014 just \u201ccan you have it?\u201d.",
  },
  {
    id: "indicative-price",
    icon: CreditCard,
    title: "Indicative price",
    description:
      "A guide figure to help you weigh things up. It\u2019s illustrative, not confirmed, and can change once your details are checked.",
  },
  {
    id: "quote",
    icon: Hourglass,
    title: "Quote",
    description:
      "A confirmed set of services, prices and terms for your address, prepared by our team. Still not an order until you accept.",
  },
  {
    id: "contract",
    icon: FileText,
    title: "Contract",
    description:
      "What you actually agree to \u2014 the binding terms, price and minimum period. Only this is legally binding.",
  },
] as const;

const ELIGIBILITY_FACTORS: readonly EligibilityFactorItem[] = [
  {
    id: "your-address",
    icon: MapPin,
    title: "Your address",
    description:
      "What services can be delivered to your exact premises \u2014 this differs even within a postcode.",
  },
  {
    id: "service-availability",
    icon: Wifi,
    title: "Service availability",
    description:
      "Each service in a bundle is checked on its own \u2014 one being available doesn\u2019t mean they all are.",
  },
  {
    id: "account-status",
    icon: Calendar,
    title: "Account & status",
    description:
      "Things like an existing agreement, or being the account holder, can affect what\u2019s possible.",
  },
  {
    id: "dependencies",
    icon: TriangleAlert,
    title: "Dependencies",
    description:
      "Care alarms, telecare or critical lines may need a safety review before anything changes.",
  },
] as const;

const MATERIAL_TERM_ROWS: readonly MaterialTermRow[] = [
  {
    id: "vat-basis",
    term: "VAT basis",
    whatItMeans:
      "Consumer prices are shown including VAT; business prices are shown excluding VAT. Your quote states the VAT basis clearly.",
  },
  {
    id: "minimum-term",
    term: "Minimum term",
    whatItMeans:
      "Most services have a minimum period (for example 24 months). It\u2019s shown before you order, per service.",
  },
  {
    id: "price-changes",
    term: "Price changes",
    whatItMeans:
      "Prices can change in line with your contract terms. Any in-contract change and your rights are set out in the terms \u2014 we don\u2019t hide this.",
  },
  {
    id: "cancellation-early-exit",
    term: "Cancellation & early exit",
    whatItMeans:
      "Leaving before the minimum term can involve early-exit charges. The amount and method are set out in your contract.",
  },
  {
    id: "bundle-discounts",
    term: "Bundle discounts",
    whatItMeans:
      "Any discount applies only where it genuinely does, on the terms stated. We don\u2019t imply a saving that isn\u2019t confirmed.",
  },
  {
    id: "fair-use-acceptable-use",
    term: "Fair use & acceptable use",
    whatItMeans:
      "Some services have fair-use or acceptable-use policies. Where they apply, they\u2019re set out in the terms.",
  },
  {
    id: "availability",
    term: "Availability",
    whatItMeans:
      "Each service is subject to availability at your address, confirmed before you order. Being in a bundle doesn\u2019t guarantee availability.",
  },
  {
    id: "equipment-installation",
    term: "Equipment & installation",
    whatItMeans:
      "Any equipment, setup or installation requirements and costs are confirmed in your quote, per service.",
  },
] as const;

const VERSION_CARDS: readonly VersionCardItem[] = [
  {
    id: "dated-and-numbered",
    icon: FileText,
    title: "Dated and numbered",
    description:
      "Full terms carry a version and date, so you can see which applies and when it changed.",
  },
  {
    id: "applies-at-order",
    icon: Clock,
    title: "Applies at order",
    description:
      "The version in force when you place an order is the one that governs your service.",
  },
  {
    id: "in-your-quote",
    icon: CreditCard,
    title: "In your quote",
    description:
      "Your quote references the applicable terms, so you can read the full, current version before you commit.",
  },
] as const;

const UNCONFIRMED_OPTIONS: readonly UnconfirmedOptionItem[] = [
  {
    id: "check-availability",
    icon: MapPin,
    title: "Check availability",
    description:
      "Resolve your exact address to see what can actually be offered, per service \u2014 the real eligibility step.",
  },
  {
    id: "request-a-quote",
    icon: Hourglass,
    title: "Request a quote",
    description:
      "Get confirmed services, prices and terms for your address from our team \u2014 enquiry only, no obligation.",
    linkLabel: "Tailored Bundle Quote",
    href: "/tailored-bundle-quote",
  },
  {
    id: "talk-to-us",
    icon: PhoneCall,
    title: "Talk to us",
    description:
      "If you have a dependency or a complex setup, a specialist can help \u2014 including a safety review where needed.",
  },
] as const;

const TERMS_FAQ_ITEMS: readonly TermsFaqItem[] = [
  {
    id: "is-this-the-contract-or-full-terms",
    question: "Is this the contract or the full terms?",
    answer:
      "No. It\u2019s a plain-English summary to help you understand how bundle terms and eligibility work. The full terms and conditions and your quote are what apply \u2014 where they differ, they take precedence.",
  },
  {
    id: "does-this-page-tell-me-if-im-eligible",
    question: "Does this page tell me if I\u2019m eligible?",
    answer:
      "No. This page explains what affects eligibility per address, service and account situation; an actual check happens when you check availability or request a quote.",
  },
  {
    id: "whats-the-difference-indicative-price-and-quote",
    question:
      "What\u2019s the difference between an indicative price and a quote?",
    answer:
      "An indicative price is an illustrative guide figure only, whereas a quote sets out confirmed services, pricing and terms for your address before you choose to accept.",
  },
  {
    id: "will-a-bundle-save-me-money",
    question: "Will a bundle save me money?",
    answer:
      "Not automatically. A bundle only includes a discount or saving where it genuinely applies under the stated terms and is set out in your quote.",
  },
  {
    id: "can-prices-change-during-my-contract",
    question: "Can prices change during my contract?",
    answer:
      "Yes, where permitted by your contract terms. Any in-contract price change rules and your rights are set out in the applicable terms.",
  },
  {
    id: "what-if-i-rely-on-my-line-for-care-or-emergencies",
    question: "What if I rely on my line for care or emergencies?",
    answer:
      "Tell us before switching. Care alarms, telecare, security/fire lines, lifts and emergency backups need careful review and appropriate planning before any change is made.",
  },
] as const;

const TERMS_RELATED_PAGES: readonly TermsRelatedPageItem[] = [
  { title: "Choose Your Services", href: "/choose-your-services" },
  { title: "See Your Savings", href: "/see-your-savings" },
  { title: "Tailored Bundle Quote", href: "/tailored-bundle-quote" },
  { title: "Check Availability", href: "/check-availability" },
  { title: "All Bundles", href: "/bundles" },
  { title: "Terms & Conditions", href: "/terms-conditions" },
] as const;

export default function BundleTermsAndEligibilitySections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "is-this-the-contract-or-full-terms",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Bundle terms and eligibility sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 lg:gap-16 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#understand-the-basics"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              The four things
            </Link>
            <Link
              href="#eligibility"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Eligibility
            </Link>
            <Link
              href="#material-terms"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Material terms
            </Link>
            <Link
              href="#versions"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Versions
            </Link>
            <Link
              href="#if-we-cant-confirm"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              If we can&apos;t confirm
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
        aria-label="A plain-English guide — the full terms apply"
        className="w-full bg-white pt-10 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A plain-English guide &mdash; the full terms apply
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page summarises how bundle eligibility and terms work, to
                help you understand them. It isn&apos;t the contract, a
                confirmed price, or legal advice, and it doesn&apos;t make a
                binding eligibility decision. Where a summary and the full terms
                differ, the full terms and your quote apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="understand-the-basics"
        aria-label="Eligibility, price, quote and contract"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                THE FOUR THINGS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              Eligibility, price, quote and contract
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              People often blur these together. Here&apos;s what each means
              &mdash; and what it doesn&apos;t.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FOUR_THING_CARDS.map((card) => {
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
        id="eligibility"
        aria-label="What affects whether you can have a bundle"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ELIGIBILITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              What affects whether you can have a
              <br />
              bundle
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Eligibility is decided per address and per service. These are the
              kinds of things we check &mdash; we don&apos;t decide it from this
              page.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {ELIGIBILITY_FACTORS.map((factor) => {
              const IconComponent = factor.icon;

              return (
                <div
                  key={factor.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {factor.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {factor.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                No binding decision here
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                This page explains eligibility; it doesn&apos;t confirm or
                refuse it. A real check happens when you check availability or
                request a quote, confirmed for your address.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="material-terms"
        aria-label="The terms that matter, in plain English"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                MATERIAL TERMS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              The terms that matter, in plain English
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A summary of the key terms a bundle can involve. These are
              explanations, not the contract &mdash; your quote and the full
              terms set out what applies to you.
            </p>
          </div>

          <div className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-[#073763] text-white">
                    <th
                      scope="col"
                      className="py-3.5 px-5 sm:px-6 text-xs font-bold tracking-wide w-44 sm:w-56"
                    >
                      Term
                    </th>
                    <th
                      scope="col"
                      className="py-3.5 px-5 sm:px-6 text-xs font-bold tracking-wide"
                    >
                      What it means
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {MATERIAL_TERM_ROWS.map((row) => (
                    <tr key={row.id} className="align-top">
                      <td className="py-4 px-5 sm:px-6 text-xs font-bold text-[#0E2F52]">
                        {row.term}
                      </td>
                      <td className="py-4 px-5 sm:px-6 text-xs text-gray-600 leading-relaxed">
                        {row.whatItMeans}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-4 leading-relaxed">
            This is a summary to aid understanding. The full terms and
            conditions, and your quote, are what apply &mdash; where they differ
            from this summary, they take precedence.
          </p>
        </div>
      </section>

      <section
        id="versions"
        aria-label="Terms are versioned"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                VERSIONS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              Terms are versioned
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Terms can be updated over time. The version that applies to you is
              the one in force when you order &mdash; not necessarily
              what&apos;s shown here today.
            </p>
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
        id="if-we-cant-confirm"
        aria-label="When something can't be confirmed"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                IF WE CAN&apos;T CONFIRM
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              When something can&apos;t be confirmed
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Sometimes eligibility or a detail can&apos;t be settled online.
              Here&apos;s what to do next &mdash; honestly, with no dead ends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {UNCONFIRMED_OPTIONS.map((option) => {
              const IconComponent = option.icon;

              return (
                <div
                  key={option.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {option.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {option.description}
                    </p>
                  </div>

                  {option.linkLabel && option.href && (
                    <div className="pt-5">
                      <Link
                        href={option.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3A66] hover:text-[#0E2F52] group"
                      >
                        <span>{option.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Terms & eligibility, answered"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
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
              Terms &amp; eligibility, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Want the real detail?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    This page explains the basics. For confirmed services,
                    prices and the full terms for your address, check
                    availability or request a quote.
                  </p>

                  <Link
                    href="#if-we-cant-confirm"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>What to do next</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/see/3.png"
                  alt="Colleagues reviewing bundle terms and analytics on display"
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
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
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

                <ArrowRight className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Check eligibility and get the full terms"
        className="w-full bg-white pt-4 pb-20 px-4 sm:px-6 lg:px-8"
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
                  SEE THE REAL DETAIL
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Check eligibility and get
                <br />
                the full terms
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                This page explains the basics. For a real eligibility check,
                confirmed prices and the full terms for your address, check
                availability or request a tailored quote &mdash; no order, no
                obligation, and nothing binding until you accept a contract.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#if-we-cant-confirm"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check Availability</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/tailored-bundle-quote"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Request a tailored quote</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Information only &mdash; not a contract, a confirmed price, a
                binding eligibility decision, or legal advice.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
