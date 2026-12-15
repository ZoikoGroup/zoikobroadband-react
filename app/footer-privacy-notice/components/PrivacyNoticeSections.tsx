"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, CreditCard, FileText, Info, Plus, X } from "lucide-react";

interface PrivacyTopicPillItem {
  readonly id: string;
  readonly label: string;
}

interface PrivacySummaryItem {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
}

interface PrivacyVersionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface PrivacyFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface PrivacyRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const PRIVACY_TOPIC_PILLS: readonly PrivacyTopicPillItem[] = [
  { id: "who-we-are", label: "Who we are" },
  { id: "data-we-collect", label: "Data we collect" },
  {
    id: "how-we-use-it-and-lawful-bases",
    label: "How we use it & lawful bases",
  },
  { id: "who-we-share-with", label: "Who we share with" },
  { id: "international-transfers", label: "International transfers" },
  { id: "how-long-we-keep-it", label: "How long we keep it" },
  { id: "your-rights", label: "Your rights" },
  {
    id: "special-category-and-vulnerability",
    label: "Special category & vulnerability",
  },
  { id: "automated-decisions", label: "Automated decisions" },
  { id: "cookies-and-similar-technologies", label: "Cookies" },
  { id: "children", label: "Children" },
  { id: "keeping-data-secure", label: "Keeping data secure" },
  { id: "contact-and-complaints", label: "Contact & complaints" },
] as const;

const PRIVACY_SUMMARIES: readonly PrivacySummaryItem[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    summary:
      "Zoiko is the controller for the personal data described here. The full notice gives our registered details and how to contact our Data Protection Officer \u2014 we don\u2019t state a specific email, address or registration number here to avoid implying a contact that may differ from the authoritative notice.",
  },
  {
    id: "data-we-collect",
    title: "Data we collect",
    summary:
      "We collect contact, account, order, billing and service usage information you provide or generate when ordering or using our services, as explained in the full Privacy Notice.",
  },
  {
    id: "how-we-use-it-and-lawful-bases",
    title: "How we use it & lawful bases",
    summary:
      "We use personal data to deliver and support services, manage accounts and billing, meet legal obligations and pursue legitimate interests or consent where required, as set out in the full notice.",
  },
  {
    id: "who-we-share-with",
    title: "Who we share with",
    summary:
      "We share data with trusted service providers, network or infrastructure partners and authorities where required by law or necessary to provide your service, under appropriate safeguards.",
  },
  {
    id: "international-transfers",
    title: "International transfers",
    summary:
      "Where personal data is transferred outside your jurisdiction, we put required legal transfer mechanisms and safeguards in place as detailed in the full Privacy Notice.",
  },
  {
    id: "how-long-we-keep-it",
    title: "How long we keep it",
    summary:
      "We retain personal data only for as long as needed for the purposes set out in our retention rules, including legal, tax, accounting and dispute resolution requirements.",
  },
  {
    id: "your-rights",
    title: "Your rights",
    summary:
      "Subject to applicable data protection law, you have rights to access, rectify or erase personal data, restrict or object to processing, data portability, and withdraw consent where relied upon.",
  },
  {
    id: "special-category-and-vulnerability",
    title: "Special category & vulnerability",
    summary:
      "Where information relates to health, vulnerability or accessibility needs \u2014 such as telecare or priority support \u2014 extra care and lawful basis requirements apply as described in the full notice.",
  },
  {
    id: "automated-decisions",
    title: "Automated decisions",
    summary:
      "The full Privacy Notice explains any automated checks or decision-making processes used in service delivery or security and any rights or safeguards that apply.",
  },
  {
    id: "cookies-and-similar-technologies",
    title: "Cookies & similar technologies",
    summary:
      "Cookies and similar technologies are explained in our Cookie Policy & Settings, where you can manage optional categories and review how they work.",
  },
  {
    id: "children",
    title: "Children",
    summary:
      "Our services and account sign-ups are aimed at adults, and our full notice sets out our approach to children\u2019s data and safeguarding on shared or family connections.",
  },
  {
    id: "keeping-data-secure",
    title: "Keeping data secure",
    summary:
      "We use technical and organisational security measures appropriate to the risk to protect personal data against unauthorised access, loss or alteration.",
  },
  {
    id: "contact-and-complaints",
    title: "Contact & complaints",
    summary:
      "If you have questions about how we handle your data or want to exercise your rights or raise a concern, contact us as set out in the full notice \u2014 you also have the right to complain to a relevant data protection regulator.",
  },
] as const;

const PRIVACY_VERSION_CARDS: readonly PrivacyVersionCardItem[] = [
  {
    id: "dated-and-numbered",
    icon: FileText,
    title: "Dated & numbered",
    description:
      "The full notice shows a version and an \u201cupdated\u201d date, so you can see what\u2019s current and when it last changed.",
  },
  {
    id: "big-changes",
    icon: Clock,
    title: "We\u2019ll tell you about big changes",
    description:
      "Where a change materially affects how we use your data or your rights, we\u2019ll let you know in an appropriate way \u2014 not bury it.",
  },
  {
    id: "always-available",
    icon: CreditCard,
    title: "Always available",
    description:
      "You can read or download the current full notice at any time, and ask us if anything isn\u2019t clear.",
  },
] as const;

const PRIVACY_FAQ_ITEMS: readonly PrivacyFaqItem[] = [
  {
    id: "is-this-the-full-privacy-notice",
    question: "Is this the full Privacy Notice?",
    answer:
      "No. These are plain-English summaries to help you understand the main points. The full Privacy Notice is the authoritative version and governs \u2014 it sets out every purpose, recipient, safeguard and retention rule in detail.",
  },
  {
    id: "how-do-i-access-correct-or-delete-my-data",
    question: "How do I access, correct or delete my data?",
    answer:
      "Contact us using the details in the full Privacy Notice and support channels. We verify your identity first to protect your data and handle requests in line with applicable law.",
  },
  {
    id: "do-you-sell-my-personal-data",
    question: "Do you sell my personal data?",
    answer:
      "No. We do not sell your personal data. Any sharing with partners or service providers is governed by our full Privacy Notice and applicable data protection law.",
  },
  {
    id: "what-if-i-rely-on-my-phone-for-telecare-or-have-a-health-need",
    question: "What if I rely on my phone for telecare or have a health need?",
    answer:
      "Let us know through our support channels so we can note relevant service or vulnerability support details appropriately and keep a reliable backup way to reach emergency services.",
  },
  {
    id: "how-do-i-complain-about-how-you-handle-my-data",
    question: "How do I complain about how you handle my data?",
    answer:
      "Raise your concern with us first so we can investigate and respond, and you can also contact the relevant data protection supervisory authority or regulator.",
  },
  {
    id: "how-does-this-relate-to-cookies",
    question: "How does this relate to cookies?",
    answer:
      "This notice covers personal data handling more broadly, while our Cookie Policy & Settings explains cookies and similar technologies and lets you set your category choices.",
  },
] as const;

const PRIVACY_RELATED_PAGES: readonly PrivacyRelatedPageItem[] = [
  { title: "Terms & Conditions", href: "/legal/terms-and-conditions" },
  { title: "Cancellation & End of Contract", href: "/account/cancellation" },
  { title: "Bundle Terms & Eligibility", href: "/legal/bundle-terms" },
  { title: "Contact Support", href: "/support/contact" },
  { title: "Security & Online Safety", href: "/support/security-safety" },
  { title: "Cookie Policy & Settings", href: "/cookie-policy-settings" },
] as const;

export default function PrivacyNoticeSections() {
  const [openTopicId, setOpenTopicId] = useState<string | null>("who-we-are");
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "is-this-the-full-privacy-notice",
  );

  const handleSelectTopicPill = (id: string) => {
    setOpenTopicId(id);
    const target = document.getElementById(`privacy-topic-${id}`);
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
        aria-label="Privacy notice sections"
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
              href="#summary-governs"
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
        aria-label="What this notice covers"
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
              What this notice covers
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Jump to a topic. Each is a short, plain-English summary &mdash;
              the full Privacy Notice sets out the detail.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto mb-9">
            {PRIVACY_TOPIC_PILLS.map((pill) => {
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
            {PRIVACY_SUMMARIES.map((item) => {
              const isOpen = openTopicId === item.id;

              return (
                <div
                  key={item.id}
                  id={`privacy-topic-${item.id}`}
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
        aria-label="Keeping this notice current"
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
              Keeping this notice current
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed mb-5">
              Our Privacy Notice is dated and version-controlled. If how we
              handle data changes, we update the notice and, where it
              significantly affects you, we&apos;ll tell you.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200/90 px-4 py-1.5 text-xs font-bold text-[#0E2F52]">
              <Clock className="w-3.5 h-3.5 text-[#0A3A66]" />
              <span>This notice is dated and version-controlled</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIVACY_VERSION_CARDS.map((card) => {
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
        id="summary-governs"
        aria-label="A summary — the full notice governs"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-4 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <FileText className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A summary &mdash; the full notice governs
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                The summaries on this page are for general understanding and
                aren&apos;t legal advice. They don&apos;t list every purpose,
                recipient, safeguard or retention period, and they don&apos;t
                state specific contacts, durations or regulators&apos; details
                &mdash; those live in the authoritative full Privacy Notice,
                which governs. Your statutory rights under UK data protection
                law apply regardless of anything summarised here.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Privacy, answered"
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
              Privacy, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Exercise your rights
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    To access, correct or delete your data, or raise a privacy
                    concern, contact us as the full notice explains. We verify
                    your identity first to protect your data.
                  </p>

                  <Link
                    href="/support/contact"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Contact &amp; complaints</span>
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
                  src="/Images/privacy/1.png"
                  alt="Glowing blue security shield with checkmark over a digital circuit network"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {PRIVACY_FAQ_ITEMS.map((item) => {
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
            {PRIVACY_RELATED_PAGES.map((page) => (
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
        aria-label="Read the full Privacy Notice"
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
                Read the full Privacy Notice
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                These summaries help you understand the main points. For the
                exact detail &mdash; every purpose, recipient, safeguard and
                retention rule &mdash; read or download the full Privacy Notice.
                Where this page and the full notice differ, the full notice
                governs.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/docs/privacy-notice.pdf"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Read the full notice (PDF)</span>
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
                Summaries only &mdash; not legal advice; your statutory data
                rights apply regardless.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
