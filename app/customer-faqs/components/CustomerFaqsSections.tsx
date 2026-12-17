"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CircleAlert,
  MessageSquare,
  Plus,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";

type FaqCategory =
  | "all"
  | "getting-started"
  | "billing"
  | "account"
  | "wifi"
  | "moving"
  | "phone";

interface CustomerFaqItem {
  readonly id: string;
  readonly category: Exclude<FaqCategory, "all">;
  readonly question: string;
  readonly answer: string;
}

interface RelatedGuideItem {
  readonly title: string;
  readonly href: string;
}

const CONTACT_SUPPORT_HREF = "/contact-support";
const SIGN_IN_HREF = "/login";

const SECTION_LINKS: readonly { label: string; href: string }[] = [
  { label: "Browse FAQs", href: "#browse-faqs" },
  { label: "Still need help?", href: "#still-need-help" },
  { label: "Related guides", href: "#related-guides" },
] as const;

const CATEGORY_FILTERS: readonly { id: FaqCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "getting-started", label: "Getting started" },
  { id: "billing", label: "Billing & payments" },
  { id: "account", label: "Account & security" },
  { id: "wifi", label: "Wi-Fi & technical" },
  { id: "moving", label: "Moving & switching" },
  { id: "phone", label: "Phone & safety" },
] as const;

const CUSTOMER_FAQ_ITEMS: readonly CustomerFaqItem[] = [
  // Getting started
  {
    id: "get-started",
    category: "getting-started",
    question: "How do I get started with Zoiko?",
    answer:
      "Start by checking what’s available at your address, then compare the plans shown for it. When you’re ready, you can order online. Availability, speeds and prices depend on your address and are confirmed during your order — not on this page.",
  },
  {
    id: "check-availability",
    category: "getting-started",
    question: "How do I check if I can get Zoiko broadband?",
    answer:
      "Use our availability checker with your postcode and address. It shows the services we can offer at that address. The result is a guide based on network data — your order confirmation is what confirms your service.",
  },
  {
    id: "after-order",
    category: "getting-started",
    question: "What happens after I order?",
    answer:
      "We’ll confirm your order through an official Zoiko channel and let you know the next steps, including any installation or equipment delivery. You can track your order online. Timescales vary by address and service, so we’ll tell you yours rather than promise a fixed date here.",
  },
  {
    id: "phone-line-needed",
    category: "getting-started",
    question: "Do I need a phone line for broadband?",
    answer:
      "Not always. Full fibre services generally don’t need a traditional phone line, while some other services may use your existing line. The availability checker and your order will show what your address needs.",
  },
  // Billing & payments
  {
    id: "see-bill",
    category: "billing",
    question: "Where can I see my bill?",
    answer:
      "Sign in to your account to view your bills and payment history. For your security, we don’t show any bill or account details on public pages like this one.",
  },
  {
    id: "how-billed",
    category: "billing",
    question: "How and when am I billed?",
    answer:
      "Your billing date and payment method are set out in your account and order confirmation. Bills are usually issued monthly. Sign in to see your own billing dates and amounts.",
  },
  {
    id: "bill-wrong",
    category: "billing",
    question: "I think my bill is wrong — what do I do?",
    answer:
      "Sign in to check the charges first, then contact us through a verified route and we’ll look into it. If you’re still unhappy after we’ve tried to put it right, our Complaints & ADR page explains how to take it further.",
  },
  {
    id: "change-payment",
    category: "billing",
    question: "How do I change my payment details?",
    answer:
      "Sign in to your account to update your payment details securely. We’ll never ask you to send card or bank details by email, text or social media.",
  },
  // Account & security
  {
    id: "reset-password",
    category: "account",
    question: "How do I sign in or reset my password?",
    answer:
      "Use the My Account sign-in page. If you’ve forgotten your password, choose the reset option and follow the steps sent to your registered email. We’ll never ask you for your full password or a one-time code.",
  },
  {
    id: "change-details",
    category: "account",
    question: "How do I change my plan or personal details?",
    answer:
      "Sign in to manage your services and update your details. Some changes may affect your contract or price — we’ll show you what changes before you confirm anything.",
  },
  {
    id: "account-safe",
    category: "account",
    question: "Is my account information safe on these pages?",
    answer:
      "Yes. These FAQs are general and never display your account information. Anything specific to you is only available after you sign in or after we’ve verified it’s you.",
  },
  {
    id: "someone-else-helps",
    category: "account",
    question: "Someone else helps me manage things — is that allowed?",
    answer:
      "Yes. You can ask us to add someone you trust to help manage your account. Contact us and we’ll explain how to set this up safely, with your permission.",
  },
  // Wi-Fi & technical
  {
    id: "broadband-not-working",
    category: "wifi",
    question: "My broadband isn’t working — what should I check?",
    answer:
      "Check your router is powered on and the cables are secure, then restart it and wait a few minutes. Check our service status page for known issues in your area. If it’s still not working, our troubleshooting guide walks you through the next steps, or you can report a fault.",
  },
  {
    id: "wifi-slow",
    category: "wifi",
    question: "My Wi-Fi is slow or patchy — any tips?",
    answer:
      "Place your router somewhere central and raised, away from thick walls and other electronics. Restarting it can help, and so can changing your Wi-Fi channel or connecting devices that need speed with a cable. Our Improve Your Wi-Fi guide has more tips.",
  },
  {
    id: "line-or-wifi",
    category: "wifi",
    question: "Is it my broadband line or my Wi-Fi?",
    answer:
      "Connect a device directly to your router with a cable and run a speed test. If the wired connection is fine, the issue is likely your Wi-Fi; if it’s also slow, it may be the line. Our troubleshooting guide helps you narrow it down.",
  },
  {
    id: "router-logins",
    category: "wifi",
    question: "Do you publish router logins or reset steps?",
    answer:
      "We don’t publish router admin passwords here for security reasons. General restart and set-up guidance is in our router guides. For anything specific to your equipment, sign in or contact us.",
  },
  // Moving & switching
  {
    id: "moving-home",
    category: "moving",
    question: "I’m moving home — what do I do?",
    answer:
      "Let us know as early as you can, and check availability at your new address. We’ll explain your options for moving your service. Our Moving Home guide covers the steps in detail.",
  },
  {
    id: "keep-number",
    category: "moving",
    question: "Can I keep my phone number?",
    answer:
      "In many cases, yes. Whether you can keep your number depends on your circumstances and the service you’re moving to. Our Keep Your Number guide explains how it works.",
  },
  {
    id: "switching-works",
    category: "moving",
    question: "How does switching to Zoiko work?",
    answer:
      "For many services, switching is led by your new provider — that’s us — so you won’t always need to contact your old provider. Check any contract terms or early exit fees with them. Our How Switching Works page explains the process.",
  },
  {
    id: "lose-service",
    category: "moving",
    question: "Will I lose service when I switch or move?",
    answer:
      "We aim to keep any gap in service as short as possible, but it can depend on your address and the type of service. We’ll tell you what to expect for your switch or move before it happens.",
  },
  // Phone & safety
  {
    id: "power-cut",
    category: "phone",
    question: "Does my home phone work in a power cut?",
    answer:
      "A digital phone needs power and broadband, so it may not work in a power cut. Keep a charged mobile phone available so you can still call 999 in an emergency.",
  },
  {
    id: "telecare-alarm",
    category: "phone",
    question: "I use a telecare or medical alarm — what should I do?",
    answer:
      "Please tell us if you rely on your phone line for a telecare alarm, care alarm or medical equipment. Some devices may need checking or changing to work with a digital line, and we can help keep you safe. Our Emergency Calling Guidance has more information.",
  },
  {
    id: "test-phone",
    category: "phone",
    question: "How do I test my phone safely?",
    answer:
      "Never test your phone by calling 999. Instead, call another phone you own, or a friend or family member, to check incoming and outgoing calls work. If you have a telecare device, contact your alarm provider about testing it.",
  },
  {
    id: "emergency-service",
    category: "phone",
    question: "Is this page an emergency service?",
    answer:
      "No. This page is general help only. If you or someone else is in danger, call 999 straight away.",
  },
] as const;

const RELATED_GUIDES: readonly RelatedGuideItem[] = [
  { title: "Help Centre & FAQs", href: "/help-centre-faqs" },
  { title: "Broadband Troubleshooting", href: "/help-broadband-troubleshooting" },
  { title: "Improve Your Wi-Fi", href: "/change-wi-fi-channel" },
  { title: "Billing & Payments", href: "/help-billing-payments" },
  { title: "Contact Support", href: "/contact-support" },
  { title: "Online Safety", href: "/online-safety" },
] as const;

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-10">
      <div className="flex items-center justify-center space-x-3 mb-3">
        <span className="h-[2px] w-8 bg-[#F59E0B]" />
        <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
          {eyebrow}
        </span>
        <span className="h-[2px] w-8 bg-[#F59E0B]" />
      </div>

      <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm sm:text-base text-gray-500 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

export default function CustomerFaqsSections() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<FaqCategory>("all");
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CUSTOMER_FAQ_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const matchesQuery =
        query === "" ||
        `${item.question} ${item.answer}`.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory]);

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
  };

  return (
    <>
      <nav
        aria-label="Customer FAQs sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-between gap-6 sm:gap-10 overflow-x-auto py-4 no-scrollbar max-w-5xl mx-auto">
            {SECTION_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <section
        aria-label="General help — not your account, and not a promise"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <CircleAlert className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug">
                General help &mdash; not your account, and not a promise
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                These FAQs give general answers. They don&apos;t show any
                account information, and they don&apos;t confirm an order, a
                booking, a repair time or compensation. For anything specific to
                you, sign in to your account or contact us through a verified
                route &mdash; and for an emergency, always call 999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="browse-faqs"
        aria-label="Your questions, answered"
        className="scroll-mt-24 w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="BROWSE FAQS"
            title="Your questions, answered"
            description="Search a question or filter by topic. These are general answers — for your own account, sign in or contact us."
          />

          <div className="max-w-xl mx-auto">
            <label htmlFor="customer-faq-search" className="sr-only">
              Search questions
            </label>
            <div className="relative">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="customer-faq-search"
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search questions, e.g. bill, Wi-Fi, move home, 999"
                className="w-full rounded-xl border border-[#CBD8E6] bg-white pl-12 pr-5 py-4 text-sm text-[#0E2F52] placeholder:text-gray-500 focus:outline-none focus:border-[#0A3A66] focus:ring-2 focus:ring-[#0A3A66]/15 transition"
              />
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter by topic"
            className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
          >
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className={`rounded-full px-4 py-2.5 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#0A3A66] border-[#0A3A66] text-white"
                      : "bg-white border-[#CBD8E6] text-[#0E2F52] hover:border-[#0A3A66]/50"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 max-w-3xl mx-auto">
            {filteredFaqs.length > 0 ? (
              <ul className="space-y-3.5">
                {filteredFaqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `customer-faq-panel-${item.id}`;

                  return (
                    <li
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
                        aria-controls={panelId}
                        onClick={() => handleToggleFaq(item.id)}
                        className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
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
                        <div
                          id={panelId}
                          className="px-6 pb-5 pt-0.5 text-xs sm:text-sm text-gray-600 leading-relaxed"
                        >
                          {item.answer}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <div className="bg-white border border-[#D6E2F0] rounded-3xl px-6 py-11 sm:px-12 text-center">
                <div className="w-[72px] h-[72px] rounded-2xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mx-auto mb-6">
                  <Search className="w-7 h-7 stroke-[1.8]" />
                </div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0E2F52] mb-3">
                  No questions match your search
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed max-w-md mx-auto mb-7">
                  Try a different word or topic &mdash; or contact us and
                  we&apos;ll help with your question directly.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleClearFilters}
                    className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#0E2F52] border border-[#CBD8E6] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors cursor-pointer"
                  >
                    Clear filters
                  </button>
                  <Link
                    href={CONTACT_SUPPORT_HREF}
                    className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors group"
                  >
                    <span>Contact Support</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            )}

            <p
              className="mt-6 text-center text-xs text-gray-500"
              aria-live="polite"
            >
              {filteredFaqs.length}{" "}
              {filteredFaqs.length === 1 ? "question" : "questions"}
            </p>
          </div>
        </div>
      </section>

      <section
        id="still-need-help"
        aria-label="Still need help?"
        className="scroll-mt-24 w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto space-y-5">
          <div className="bg-white border border-[#0E2F52]/70 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-5 sm:px-6 sm:py-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0E2F52] flex items-center justify-center shrink-0 mt-0.5">
              <MessageSquare className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug mb-1">
                Still need help?
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                If you can&apos;t find your answer, or it&apos;s about your own
                account, we&apos;ll help. Sign in to view or change your account
                safely, or contact us through a verified route &mdash; we verify
                it&apos;s you before sharing any account detail. We won&apos;t
                ask for your full password or a one-time code.
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-4">
                <Link
                  href={CONTACT_SUPPORT_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors group"
                >
                  <span>Contact Support</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={SIGN_IN_HREF}
                  className="inline-flex items-center justify-center bg-white hover:bg-gray-50 text-[#0E2F52] border border-[#CBD8E6] font-bold text-xs sm:text-sm px-5 py-3 rounded-xl transition-colors"
                >
                  Sign in to My Account
                </Link>
              </div>
            </div>
          </div>

          <div className="bg-[#F2F7FD] border border-[#C9DAEE] rounded-2xl px-5 py-5 sm:px-6 sm:py-6 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#E2EDF9] text-[#0E2F52] flex items-center justify-center shrink-0 mt-0.5">
              <ShieldAlert className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug">
                In an emergency, call 999
              </h2>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                This page isn&apos;t an emergency service. A digital phone needs
                power and broadband, so it may not work in a power cut &mdash;
                keep a charged mobile, and tell us if you rely on your line for
                a care alarm, telecare or medical equipment so we can help keep
                you safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="related-guides"
        aria-label="Related guides"
        className="scroll-mt-24 w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <SectionHeading eyebrow="KEEP EXPLORING" title="Related guides" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RELATED_GUIDES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-semibold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {page.title}
                </span>
                <ArrowRight
                  aria-hidden="true"
                  className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Can’t find your answer?"
        className="w-full bg-white text-white font-sans antialiased overflow-x-hidden pt-6 pb-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="relative bg-gradient-to-br from-[#0B3460] via-[#0D3D6C] to-[#114C80] text-white rounded-3xl px-6 py-14 sm:px-12 sm:py-16 overflow-hidden shadow-lg">
            <div
              className="pointer-events-none select-none hidden sm:block absolute -bottom-40 right-0 w-[380px] h-[380px] rounded-full border border-white/10"
              aria-hidden="true"
            />

            <div className="relative z-10 text-center max-w-xl mx-auto">
              <div className="flex items-center justify-center space-x-3 mb-3">
                <span className="h-[2px] w-7 bg-[#F5B82E]" />
                <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                  WE&apos;RE HERE TO HELP
                </span>
                <span className="h-[2px] w-7 bg-[#F5B82E]" />
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Can&apos;t find your answer?
              </h2>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-7">
                For anything about your own account, sign in to view and change
                it safely, or contact us through a verified route &mdash;
                we&apos;ll confirm it&apos;s you first. These FAQs are general
                help and don&apos;t show your account details.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href={CONTACT_SUPPORT_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Contact Support</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="#browse-faqs"
                  className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  Back to FAQs
                </Link>
              </div>

              <p className="text-[11px] sm:text-xs text-slate-300/85 max-w-sm mx-auto">
                General help only &mdash; not your account, and not a promise of
                an outcome. For an emergency, call 999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
