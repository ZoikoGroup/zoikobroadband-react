"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUp,
  CheckCircle2,
  Compass,
  CreditCard,
  FileText,
  Info,
  ListFilter,
  MapPin,
  MessageSquare,
  Plus,
  Shield,
  User,
} from "lucide-react";

interface ExpectCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface TechCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface PriceCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SupportCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface WhyFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface WhyRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const EXPECT_CARDS: readonly ExpectCardItem[] = [
  {
    id: "clear-choices",
    icon: ListFilter,
    title: "Clear choices",
    description:
      "We explain full fibre and part fibre plainly, so you know what you\u2019re buying. The trade-off: what\u2019s available depends on your address, so the choice isn\u2019t the same everywhere.",
  },
  {
    id: "full-fibre-where-built",
    icon: Plus,
    title: "Full fibre where it\u2019s built",
    description:
      "Where full fibre (FTTP) has reached your premises, it typically brings the highest, most consistent speeds. The trade-off: it isn\u2019t everywhere yet, so some addresses get part fibre.",
  },
  {
    id: "transparent-pricing",
    icon: CreditCard,
    title: "Transparent pricing",
    description:
      "We show the basis of what you pay, including VAT for consumers, and confirm it before you order. The trade-off: prices depend on the plan and address, so we don\u2019t quote a single figure here.",
  },
  {
    id: "support-you-can-reach",
    icon: MessageSquare,
    title: "Support you can reach",
    description:
      "We offer accessible ways to get help, including routes that don\u2019t need a voice call. The trade-off: we publish our actual support channels and hours, rather than claim round-the-clock cover we can\u2019t evidence.",
  },
  {
    id: "safety-taken-seriously",
    icon: Shield,
    title: "Safety taken seriously",
    description:
      "We\u2019re upfront about digital voice, power cuts and 999, and about telecare. The trade-off: honesty means telling you the limits, not pretending a digital line behaves exactly like the old one.",
  },
  {
    id: "straight-talking",
    icon: CheckCircle2,
    title: "Straight-talking",
    description:
      "We qualify our claims and avoid hype. The trade-off: you won\u2019t see \u201cthe UK\u2019s best\u201d or \u201cguaranteed fastest\u201d here \u2014 just what we can actually back up.",
  },
] as const;

const TECH_CARDS: readonly TechCardItem[] = [
  {
    id: "full-fibre-fttp",
    icon: Plus,
    title: "Full fibre (FTTP)",
    description:
      "Fibre all the way to your premises, typically the highest and most consistent speeds \u2014 where it\u2019s been built to your address.",
  },
  {
    id: "part-fibre-sogea",
    icon: Compass,
    title: "Part fibre (SOGEA)",
    description:
      "Fibre to the cabinet, then copper to you \u2014 a dependable option where full fibre isn\u2019t available yet. It isn\u2019t full fibre, and we won\u2019t call it that.",
  },
  {
    id: "confirmed-at-address",
    icon: MapPin,
    title: "Confirmed at your address",
    description:
      "Availability is decided per property and can differ between neighbours. Check your exact address to see what can actually be offered \u2014 we don\u2019t assume it from a postcode.",
  },
] as const;

const PRICE_CARDS: readonly PriceCardItem[] = [
  {
    id: "clear-basis",
    icon: CreditCard,
    title: "Clear basis",
    description:
      "We show what you pay and on what basis \u2014 including VAT for consumers, excluding VAT for business \u2014 and confirm it before you order.",
  },
  {
    id: "no-cheapest-or-free-hype",
    icon: CheckCircle2,
    title: "No \u201ccheapest\u201d or \u201cfree\u201d hype",
    description:
      "We don\u2019t claim to be the cheapest, or label things \u201cfree\u201d unless they genuinely are. Any discount or saving is confirmed for your situation, not assumed.",
  },
  {
    id: "confirmed-not-guessed",
    icon: ArrowUp,
    title: "Confirmed, not guessed",
    description:
      "Your actual price depends on the plan and your address. You see it \u2014 and any minimum term \u2014 before you commit. See Bundles and Build Your Bundle to compare options.",
  },
] as const;

const SUPPORT_CARDS: readonly SupportCardItem[] = [
  {
    id: "more-than-one-way",
    icon: MessageSquare,
    title: "More than one way to reach us",
    description:
      "Get help through our published channels, including routes that don\u2019t need a voice call. See Contact Support for the current ways and hours.",
  },
  {
    id: "accessible-and-inclusive",
    icon: User,
    title: "Accessible & inclusive",
    description:
      "Accessible contact options and support are available, and you never have to make a voice call to get help. See Accessibility & Inclusion.",
  },
  {
    id: "guides-and-self-help",
    icon: FileText,
    title: "Guides & self-help",
    description:
      "Our guides and FAQs help you set up, troubleshoot and understand your service \u2014 so you can often get answers without waiting.",
  },
] as const;

const WHY_FAQ_ITEMS: readonly WhyFaqItem[] = [
  {
    id: "is-zoiko-best-or-cheapest",
    question: "Is Zoiko the best or cheapest broadband?",
    answer:
      "We don\u2019t make \u201cbest\u201d or \u201ccheapest\u201d claims \u2014 they depend on your needs and address, and we\u2019d rather not inflate what we can\u2019t prove. This page sets out what we offer and the trade-offs so you can decide.",
  },
  {
    id: "will-i-get-full-fibre-with-zoiko",
    question: "Will I get full fibre with Zoiko?",
    answer:
      "Full fibre (FTTP) is available where it has been built to your property, while part fibre (SOGEA) may be offered where full fibre isn\u2019t yet available. Checking your exact address confirms what applies.",
  },
  {
    id: "do-you-offer-24-7-support",
    question: "Do you offer 24/7 support?",
    answer:
      "We publish our actual support channels and hours rather than claiming round-the-clock cover we can\u2019t evidence, and we also offer self-help guides and non-voice contact options.",
  },
  {
    id: "why-dont-you-show-reviews-or-customer-numbers",
    question: "Why don\u2019t you show reviews or customer numbers?",
    answer:
      "We don\u2019t publish customer counts, competitor comparisons or testimonials we can\u2019t evidence \u2014 where we can\u2019t evidence a claim, we don\u2019t make it.",
  },
  {
    id: "what-about-my-phone-and-emergencies",
    question: "What about my phone and emergencies?",
    answer:
      "Digital voice services run through your router and need power and broadband, so they may not work during a power cut or outage. Keep a charged mobile as a backup, tell us if you rely on telecare or medical alarms, and call 999 in an emergency.",
  },
  {
    id: "does-reading-this-commit-me-to-anything",
    question: "Does reading this commit me to anything?",
    answer:
      "No. Reading this page \u2014 or checking your address \u2014 does not commit you to an order. You see confirmed availability, pricing and any minimum term before you choose to order.",
  },
] as const;

const WHY_RELATED_PAGES: readonly WhyRelatedPageItem[] = [
  { title: "Fibre Explained", href: "/wired-a-wireless-speed" },
  { title: "All Broadband Deals", href: "/all-broadband-deals" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Bundles", href: "/bundles" },
  { title: "Accessibility & Inclusion", href: "/accessibility-inclusion" },
  { title: "Contact Support", href: "/contact-us" },
] as const;

export default function WhyChooseZoikoSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "is-zoiko-best-or-cheapest",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Why choose Zoiko sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#reasons-to-consider"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Reasons to consider us
            </Link>
            <Link
              href="#technology"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Technology
            </Link>
            <Link
              href="#pricing-and-value"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Pricing &amp; value
            </Link>
            <Link
              href="#support"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Support
            </Link>
            <Link
              href="#safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety
            </Link>
            <Link
              href="#speak-to-us"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Speak to us
            </Link>
          </div>
        </div>
      </nav>

      <section
        id="reasons-to-consider"
        aria-label="What you can expect from Zoiko"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-5xl mx-auto mb-12 bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Reasons to consider &mdash; not guarantees
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page explains why people choose Zoiko, with the trade-offs.
                It isn&apos;t a ranking, an award claim, or a promise about
                price, speed or availability. We don&apos;t publish customer
                counts, competitor comparisons or testimonials we can&apos;t
                evidence. What&apos;s available to you &mdash; and the price
                &mdash; is confirmed at your exact address before you order.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                REASONS TO CONSIDER US
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What you can expect from Zoiko
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Honest reasons to weigh us up &mdash; each with the trade-off, so
              you can judge for yourself.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXPECT_CARDS.map((card) => {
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
        id="technology"
        aria-label="Full fibre and part fibre"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                TECHNOLOGY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Full fibre and part fibre
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We offer both, and we&apos;re clear about the difference. Which
              you can get is decided at your exact address.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TECH_CARDS.map((card) => {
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
        id="pricing-and-value"
        aria-label="Honest about price"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                PRICING &amp; VALUE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Honest about price
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Value is more than a headline number. Here&apos;s how we approach
              it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRICE_CARDS.map((card) => {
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
        id="support"
        aria-label="Help when you need it"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SUPPORT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Help when you need it
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We publish the support we actually offer &mdash; not claims we
              can&apos;t stand behind.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SUPPORT_CARDS.map((card) => {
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
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#F5F8FC] border border-gray-200/80 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Shield className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Digital phone, power cuts &amp; 999
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                If you choose a home phone, it&apos;s usually a digital voice
                service through your router &mdash; which needs power and
                broadband, so it may not work in a power cut, including for 999.
                Keep a charged mobile as a backup, and if you rely on your line
                for telecare or a medical alarm, tell us so we can help keep you
                safe. For an emergency, always call 999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="speak-to-us"
        aria-label="Want to see what you can get?"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-5 sm:px-6 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <MessageSquare className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-2.5">
              <div>
                <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  Want to see what you can get?
                </h2>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mt-1">
                  The honest answer for your home or business comes from
                  checking your exact address &mdash; it shows what&apos;s
                  available and the price before you order. Prefer to talk it
                  through? Our team can help, with no obligation.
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
                  href="/contact-us"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F5F8FC] text-[#0E2F52] border border-gray-200 font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>Speak to our team</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Choosing Zoiko, answered"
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
              Choosing Zoiko, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    See what you can get
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    The honest answer is address-level. Checking shows
                    availability and price before you order &mdash; nothing is
                    ordered by checking.
                  </p>

                  <Link
                    href="/check-availability"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Check your address</span>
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
                  src="/Images/why/1.png"
                  alt="Person working on a laptop at a wooden table beside a bright window overlooking brick homes"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {WHY_FAQ_ITEMS.map((item) => {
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
            {WHY_RELATED_PAGES.map((page) => (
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
        aria-label="Check what Zoiko can offer you"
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
                  SEE FOR YOURSELF
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Check what Zoiko can offer you
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                The honest answer is at your address. Check to see what&apos;s
                available and the price before you order &mdash; or talk it
                through with our team, with no obligation. Nothing here confirms
                availability or an order.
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
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Speak to our team</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Reasons to consider only &mdash; not a ranking, a price, or a
                guarantee of availability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
