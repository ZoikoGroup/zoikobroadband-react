"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  FileText,
  Home,
  Info,
  ListFilter,
  MapPin,
  MessageSquare,
  Shield,
  User,
} from "lucide-react";

interface WhoWeAreCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface WhatWeDoCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface WhatToExpectCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CompanyLegalCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AboutFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface AboutRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const WHO_WE_ARE_CARDS: readonly WhoWeAreCardItem[] = [
  {
    id: "a-broadband-provider",
    icon: Home,
    title: "A broadband provider",
    description:
      "We provide home and business broadband, and related services like digital voice. Our role is as your provider \u2014 selling, setting up and supporting your service.",
  },
  {
    id: "trading-brand-legal-entity",
    icon: FileText,
    title: "Trading brand & legal entity",
    description:
      "\u201cZoiko\u201d is our trading brand. It\u2019s operated by a registered company, and the exact legal name, number and status are shown on the official register \u2014 the authoritative source for that detail.",
  },
  {
    id: "honest-by-default",
    icon: Shield,
    title: "Honest by default",
    description:
      "We only make claims we can evidence. Where we can\u2019t verify something \u2014 group structure, partnerships, rankings \u2014 we don\u2019t assert it, and we point you to the source that can.",
  },
] as const;

const WHAT_WE_DO_CARDS: readonly WhatWeDoCardItem[] = [
  {
    id: "home-broadband",
    icon: Home,
    title: "Home broadband",
    description:
      "Full fibre (FTTP) and part fibre (SOGEA) where available, with options like digital voice. Availability and price are confirmed at your address.",
  },
  {
    id: "business-broadband",
    icon: Briefcase,
    title: "Business broadband",
    description:
      "Connectivity and voice for businesses, including multi-site needs. Business options are tailored and quoted rather than promised as fixed here.",
  },
  {
    id: "delivered-to-your-address",
    icon: MapPin,
    title: "Delivered to your address",
    description:
      "What can be delivered depends on the access network at your premises. We don\u2019t infer availability from a postcode \u2014 a property check confirms it.",
  },
] as const;

const WHAT_TO_EXPECT_CARDS: readonly WhatToExpectCardItem[] = [
  {
    id: "clear-information",
    icon: ListFilter,
    title: "Clear information",
    description:
      "Plain explanations of what you\u2019re buying, with prices and terms confirmed before you order \u2014 and guides to help you understand your service.",
  },
  {
    id: "accessible-support",
    icon: User,
    title: "Accessible support",
    description:
      "Accessible ways to reach us, including routes that don\u2019t need a voice call. We publish the channels and hours we actually offer.",
  },
  {
    id: "safety-and-honesty",
    icon: Shield,
    title: "Safety & honesty",
    description:
      "We\u2019re upfront about limits \u2014 like digital voice in a power cut \u2014 and we handle your data per our Privacy Notice. We\u2019d rather be straight than oversell.",
  },
] as const;

const COMPANY_LEGAL_CARDS: readonly CompanyLegalCardItem[] = [
  {
    id: "official-company-register",
    icon: FileText,
    title: "Official company register",
    description:
      "The registered company name, number, registered office and current filing status are maintained on the official public register \u2014 the authoritative record for company detail.",
  },
  {
    id: "policies-and-terms",
    icon: FileText,
    title: "Policies & terms",
    description:
      "Our Terms & Conditions, Privacy Notice, Cookie Policy and Complaints & ADR set out the formal detail. Where this page and those differ, those govern.",
  },
  {
    id: "ask-us-directly",
    icon: MessageSquare,
    title: "Ask us directly",
    description:
      "Need company or regulatory information we don\u2019t show here? Contact us and we\u2019ll point you to the verified source or the right team.",
  },
] as const;

const ABOUT_FAQ_ITEMS: readonly AboutFaqItem[] = [
  {
    id: "is-zoiko-the-company-name",
    question: "Is \u201cZoiko\u201d the company name?",
    answer:
      "\u201cZoiko\u201d is our trading brand. It\u2019s operated by a registered company whose exact legal name, number and current status are shown on the official company register \u2014 the authoritative source we point you to for that detail.",
  },
  {
    id: "where-can-i-find-registered-company-details",
    question: "Where can I find your registered company details?",
    answer:
      "Our registered company name, number, registered office and filing status are maintained on the official public company register and referenced in our statutory legal notices.",
  },
  {
    id: "do-you-have-partners-awards-or-group",
    question: "Do you have partners, awards or a group you can tell me about?",
    answer:
      "We don\u2019t restate group structure, partnerships, award claims or rankings on this page unless they can be independently verified here.",
  },
  {
    id: "what-broadband-do-you-actually-offer",
    question: "What broadband do you actually offer?",
    answer:
      "We provide home and business broadband \u2014 including full fibre (FTTP) and part fibre (SOGEA) where available \u2014 alongside services like digital voice. Checking your exact address confirms what can be delivered.",
  },
  {
    id: "how-do-i-contact-you-or-raise-a-complaint",
    question: "How do I contact you or raise a complaint?",
    answer:
      "Use our Contact Us page to send a message, phone during support hours, or write to us. Formal complaints are logged on a separate tracked route with independent ADR escalation details.",
  },
  {
    id: "does-this-page-confirm-anything-about-my-service",
    question: "Does this page confirm anything about my service?",
    answer:
      "No. This page is a plain introduction only. Availability, pricing and contract terms are confirmed at your address and governed by our formal Terms & Conditions.",
  },
] as const;

const ABOUT_RELATED_PAGES: readonly AboutRelatedPageItem[] = [
  { title: "Why Choose Zoiko", href: "/why-choose-zoiko" },
  { title: "Our Connectivity Approach", href: "/our-connectivity-approach" },
  { title: "Contact Us", href: "/contact-us" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
  { title: "Privacy Notice", href: "/privacy-notice" },
  { title: "Complaints & ADR", href: "/complaints-resolution" },
] as const;

export default function AboutUsSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "is-zoiko-the-company-name",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="About us sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#who-we-are"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Who we are
            </Link>
            <Link
              href="#what-we-do"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What we do
            </Link>
            <Link
              href="#what-to-expect"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What to expect
            </Link>
            <Link
              href="#company-and-legal-details"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Company &amp; legal
            </Link>
            <Link
              href="#safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety
            </Link>
            <Link
              href="#contact"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>

      <section
        id="who-we-are"
        aria-label="Zoiko, in plain terms"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-5xl mx-auto mb-12 bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                About us &mdash; not the statutory record
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This is an introduction to Zoiko, not our formal company
                disclosure. For the authoritative company name, number,
                registered office and filing status, use the official company
                register and our statutory details. We don&apos;t restate legal
                status, group structure or partnerships we can&apos;t verify
                here, and we don&apos;t make award, ranking or
                &ldquo;trusted/fastest&rdquo; claims.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHO WE ARE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Zoiko, in plain terms
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A broadband provider for homes and businesses. Here&apos;s how the
              brand and the service fit together.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHO_WE_ARE_CARDS.map((card) => {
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
        id="what-we-do"
        aria-label="Broadband for homes and businesses"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT WE DO
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Broadband for homes and businesses
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              What we offer, explained without overclaiming. What you can
              actually get is confirmed at your exact address.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHAT_WE_DO_CARDS.map((card) => {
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
        id="what-to-expect"
        aria-label="How we try to work"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT TO EXPECT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How we try to work
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A few things customers can reasonably expect &mdash; stated as
              intentions, not guarantees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHAT_TO_EXPECT_CARDS.map((card) => {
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
        id="company-and-legal-details"
        aria-label="Where the verified facts live"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                COMPANY &amp; LEGAL
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Where the verified facts live
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              For anything official, go to the authoritative source rather than
              rely on marketing copy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMPANY_LEGAL_CARDS.map((card) => {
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
                Why we defer to the register
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Company status and filings change, and the official register is
                the single source of truth. We point you there for the current,
                exact position rather than restate details that could be out of
                date or that we can&apos;t verify on this page.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="safety"
        aria-label="Digital phone, power cuts & 999"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-12 pb-6 px-4 sm:px-6 lg:px-8"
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
                If you have a home phone with us, it&apos;s usually a digital
                voice service through your router, which needs power and
                broadband &mdash; so it may not work in a power cut, including
                for 999. Keep a charged mobile as a backup, and tell us if you
                rely on your line for telecare. For an emergency, always call
                999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="contact"
        aria-label="Want to talk to us?"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-5 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <MessageSquare className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-2.5">
              <div>
                <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  Want to talk to us?
                </h2>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mt-1">
                  For questions about your service, an order, or company
                  information, use our verified contact routes. We&apos;ll route
                  you to the right team and give you a reference &mdash; and
                  point you to official sources for anything statutory.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-4 py-2.5 rounded-xl transition-colors group"
                >
                  <span>Contact Us</span>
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
                  <span>Check Broadband Availability</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="About Zoiko, answered"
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
              About Zoiko, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Looking for official detail?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Company status, policies and contact routes have
                    authoritative sources. We point you to them rather than
                    restate them here.
                  </p>

                  <Link
                    href="#company-and-legal-details"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Company &amp; legal</span>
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
                  src="/Images/about/1.png"
                  alt="Zoiko team members reviewing connectivity analytics together in an office"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {ABOUT_FAQ_ITEMS.map((item) => {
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
            {ABOUT_RELATED_PAGES.map((page) => (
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
        aria-label="Questions about Zoiko?"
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
                  GET IN TOUCH
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Questions about Zoiko?
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                For your service or an order, check your address or contact our
                team. For official company and policy detail, we point you to
                the authoritative sources. Nothing here confirms availability or
                an order.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Contact Us</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#company-and-legal-details"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Company &amp; legal details</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                An introduction only &mdash; not the statutory company record,
                and not a guarantee of availability.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
