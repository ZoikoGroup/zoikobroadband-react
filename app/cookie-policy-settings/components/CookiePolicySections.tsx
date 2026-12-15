"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Compass,
  Cookie,
  CreditCard,
  Disc,
  FileText,
  Info,
  List,
  Lock,
  Plus,
  Shield,
  X,
} from "lucide-react";

type OptionalCookieKey = "analytics" | "personalisation" | "advertising";

interface CookieToggleCategory {
  readonly id: OptionalCookieKey | "strictlyNecessary";
  readonly title: string;
  readonly description: string;
  readonly statusBadge: string;
  readonly locked?: boolean;
}

interface AboutCookieCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CookiePurposeAccordionItem {
  readonly id: string;
  readonly title: string;
  readonly badgeText: string;
  readonly details: string;
}

interface BrowserControlCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface PolicyVersionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CookieFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface CookieRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const COOKIE_TOGGLE_CATEGORIES: readonly CookieToggleCategory[] = [
  {
    id: "strictlyNecessary",
    title: "Strictly necessary",
    description:
      "Needed for the site to work \u2014 security, signing in, remembering your cookie choices, and basic features. These don\u2019t need consent and are always on.",
    statusBadge: "ALWAYS ACTIVE",
    locked: true,
  },
  {
    id: "analytics",
    title: "Analytics & performance",
    description:
      "Help us understand how the site is used so we can improve it \u2014 for example which pages are visited and where things go wrong. Used only if you allow it, and off until then.",
    statusBadge: "CURRENTLY OFF",
  },
  {
    id: "personalisation",
    title: "Personalisation",
    description:
      "Remember choices you make \u2014 like preferences and tailored content \u2014 to give you a more relevant experience. Optional, and off until you turn it on.",
    statusBadge: "CURRENTLY OFF",
  },
  {
    id: "advertising",
    title: "Advertising & marketing",
    description:
      "Used to measure campaigns and show more relevant ads, sometimes with partners. We never load advertising technologies before you consent, and you can withdraw at any time.",
    statusBadge: "CURRENTLY OFF",
  },
] as const;

const ABOUT_COOKIE_CARDS: readonly AboutCookieCardItem[] = [
  {
    id: "what-they-do",
    icon: Disc,
    title: "What they do",
    description:
      "They let a site remember things between pages or visits \u2014 keeping you signed in, holding your preferences, or helping measure how the site performs.",
  },
  {
    id: "first-vs-third-party",
    icon: List,
    title: "First vs third party",
    description:
      "Some are set by us (first party); some by partners whose tools we might use (third party). Optional third-party tools only load after you allow their category.",
  },
  {
    id: "similar-technologies",
    icon: Compass,
    title: "Similar technologies",
    description:
      "Pixels, local storage and device signals can work like cookies. We treat them the same way \u2014 off until consent, unless strictly necessary.",
  },
] as const;

const COOKIE_PURPOSE_ITEMS: readonly CookiePurposeAccordionItem[] = [
  {
    id: "purpose-strictly-necessary",
    title: "Strictly necessary",
    badgeText: "always on",
    details:
      "These make the site work and keep it secure \u2014 signing in, protecting against fraud, load balancing, and remembering your cookie choices. They don\u2019t require consent under the rules, so they can\u2019t be turned off here. They aren\u2019t used to profile you.",
  },
  {
    id: "purpose-analytics",
    title: "Analytics & performance",
    badgeText: "optional",
    details:
      "Optional cookies that help us understand page visits, navigation flow and technical errors so we can improve the site. Off by default until you allow them.",
  },
  {
    id: "purpose-personalisation",
    title: "Personalisation",
    badgeText: "optional",
    details:
      "Optional cookies that remember preferences and display choices so your experience stays consistent. Off by default until you allow them.",
  },
  {
    id: "purpose-advertising",
    title: "Advertising & marketing",
    badgeText: "optional",
    details:
      "Optional cookies and similar technologies used to measure campaign reach and relevance, sometimes with partners. Nothing is set for this category until you consent.",
  },
] as const;

const BROWSER_CONTROL_CARDS: readonly BrowserControlCardItem[] = [
  {
    id: "see-and-delete-cookies",
    icon: Cookie,
    title: "See & delete cookies",
    description:
      "Every major browser lets you view and delete cookies already stored, and block or limit new ones. Clearing them may sign you out or reset preferences.",
  },
  {
    id: "privacy-settings",
    icon: Lock,
    title: "Privacy settings",
    description:
      "Browser privacy controls can block third-party cookies and tracking. These sit alongside your choices here, which we always respect.",
  },
  {
    id: "on-shared-devices",
    icon: Shield,
    title: "On shared devices",
    description:
      "On a family or shared device, clearing cookies and signing out helps keep accounts private. If children use the device, this page\u2019s choices apply to this browser.",
  },
] as const;

const POLICY_VERSION_CARDS: readonly PolicyVersionCardItem[] = [
  {
    id: "dated-and-numbered",
    icon: FileText,
    title: "Dated & numbered",
    description:
      "The policy shows a version and an \u201cupdated\u201d date, so you can see when it last changed and what\u2019s current.",
  },
  {
    id: "fresh-consent-when-needed",
    icon: Clock,
    title: "Fresh consent when needed",
    description:
      "If we add a new purpose or partner, we treat it as off until you allow it \u2014 your earlier choice isn\u2019t stretched to cover something new.",
  },
  {
    id: "always-reachable",
    icon: CreditCard,
    title: "Always reachable",
    description:
      "This page stays linked in the footer, so you can read the policy and change or withdraw your choices at any time.",
  },
] as const;

const COOKIE_FAQ_ITEMS: readonly CookieFaqItem[] = [
  {
    id: "do-i-have-to-accept-cookies",
    question: "Do I have to accept cookies?",
    answer:
      "No. Only strictly necessary cookies are set, because the site needs them. Everything else is optional and off until you choose to allow it \u2014 and rejecting is as easy as accepting.",
  },
  {
    id: "will-rejecting-cookies-break-the-site",
    question: "Will rejecting cookies break the site?",
    answer:
      "No. Rejecting optional cookies never blocks the core site or strictly necessary features like security, signing in, and saving your cookie choices.",
  },
  {
    id: "how-do-i-change-or-withdraw-my-choices-later",
    question: "How do I change or withdraw my choices later?",
    answer:
      "You can revisit this page from the footer link at any time to update or withdraw your optional cookie choices as easily as you gave consent.",
  },
  {
    id: "why-dont-i-see-a-list-of-every-named-cookie",
    question: "Why don\u2019t I see a list of every named cookie?",
    answer:
      "This preference centre groups cookies by purpose and lets you set your choices. The operative policy and your saved choices in the live service govern, and optional tools are not loaded before consent.",
  },
  {
    id: "what-about-children-or-shared-devices",
    question: "What about children or shared devices?",
    answer:
      "Choices saved on this page apply to this browser. On shared or family devices, signing out and clearing browser cookies helps keep account sessions and preferences private.",
  },
  {
    id: "do-you-use-my-cookie-choices-as-consent-for-everything",
    question: "Do you use my cookie choices as consent for everything?",
    answer:
      "No. Cookie preferences only apply to cookies and similar technologies for their selected purposes, and do not override separate privacy rights or notices.",
  },
] as const;

const COOKIE_RELATED_PAGES: readonly CookieRelatedPageItem[] = [
  { title: "Privacy Notice", href: "/privacy-notice" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
  { title: "Account Security", href: "/account-security" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Security & Online Safety", href: "/security-online-safety" },
  { title: "Accessibility Support", href: "/accessibility-support" },
] as const;

export default function CookiePolicySections() {
  const [optionalChoices, setOptionalChoices] = useState<
    Record<OptionalCookieKey, boolean>
  >({
    analytics: false,
    personalisation: false,
    advertising: false,
  });

  const [savedNotice, setSavedNotice] = useState(
    "Optional cookies are currently all off. You can change or withdraw this at any time \u2014 this page stays in the footer.",
  );

  const [openPurposeId, setOpenPurposeId] = useState<string | null>(
    "purpose-strictly-necessary",
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "do-i-have-to-accept-cookies",
  );

  const handleToggleOptional = (key: OptionalCookieKey) => {
    setOptionalChoices((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleAcceptAll = () => {
    setOptionalChoices({
      analytics: true,
      personalisation: true,
      advertising: true,
    });
    setSavedNotice(
      "All optional cookie categories are set to on in this browser. You can reject or withdraw them anytime from this page.",
    );
  };

  const handleRejectAllOptional = () => {
    setOptionalChoices({
      analytics: false,
      personalisation: false,
      advertising: false,
    });
    setSavedNotice(
      "Optional cookies are currently all off. You can change or withdraw this at any time \u2014 this page stays in the footer.",
    );
  };

  const handleSaveMyChoices = () => {
    const enabledLabels: string[] = [];
    if (optionalChoices.analytics)
      enabledLabels.push("Analytics & performance");
    if (optionalChoices.personalisation) enabledLabels.push("Personalisation");
    if (optionalChoices.advertising)
      enabledLabels.push("Advertising & marketing");

    if (enabledLabels.length === 0) {
      setSavedNotice(
        "Choices saved: optional cookies are off; strictly necessary cookies remain active.",
      );
      return;
    }

    setSavedNotice(
      `Choices saved in this browser: ${enabledLabels.join(", ")} enabled alongside strictly necessary cookies.`,
    );
  };

  const handleTogglePurpose = (id: string) => {
    setOpenPurposeId((prev) => (prev === id ? null : id));
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Cookie policy and settings sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#cookie-settings"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Cookie settings
            </Link>
            <Link
              href="#about-cookies"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              About cookies
            </Link>
            <Link
              href="#categories"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Categories
            </Link>
            <Link
              href="#your-browser"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Your browser
            </Link>
            <Link
              href="#version"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Version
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
        aria-label="A working preference centre — not a live cookie list"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A working preference centre &mdash; not a live cookie list
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This page lets you set your choices and explains the purposes we
                group cookies into. It isn&apos;t a published inventory of every
                named cookie or vendor &mdash; the operative policy and your
                saved choices in the live service govern. In this preview, your
                choices are remembered only in this browser and nothing is
                actually loaded or tracked.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="cookie-settings"
        aria-label="Choose what you allow"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                COOKIE SETTINGS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Choose what you allow
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Turn purposes on or off, or use one button to accept or reject
              everything optional. Strictly necessary cookies can&apos;t be
              switched off because the site needs them to work.
            </p>
          </div>

          <div className="max-w-3xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="divide-y divide-gray-200/80">
              {COOKIE_TOGGLE_CATEGORIES.map((category) => {
                const isOptional = category.id !== "strictlyNecessary";
                const isChecked = !isOptional
                  ? true
                  : optionalChoices[category.id];
                const badgeLabel = !isOptional
                  ? "ALWAYS ACTIVE"
                  : isChecked
                    ? "CURRENTLY ON"
                    : "CURRENTLY OFF";

                return (
                  <div
                    key={category.id}
                    className="py-5 first:pt-0 flex items-start justify-between gap-5"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                        {category.title}
                      </h3>

                      <p className="text-xs text-gray-600 leading-relaxed">
                        {category.description}
                      </p>

                      <span className="inline-block rounded bg-[#EEF4FA] px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#0A3A66] uppercase mt-1">
                        {badgeLabel}
                      </span>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={isChecked}
                      aria-disabled={category.locked}
                      aria-label={`Toggle ${category.title}`}
                      disabled={category.locked}
                      onClick={() => {
                        if (isOptional) {
                          handleToggleOptional(category.id);
                        }
                      }}
                      className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 mt-0.5 ${
                        category.locked
                          ? "bg-[#64748B] cursor-not-allowed"
                          : isChecked
                            ? "bg-[#073763] cursor-pointer"
                            : "bg-[#CBD5E1] cursor-pointer"
                      }`}
                    >
                      <span
                        className={`block w-5 h-5 rounded-full bg-white shadow-2xs transition-transform ${
                          isChecked ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-gray-200/80 pt-6 mt-2 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="w-full bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  Accept all
                </button>

                <button
                  type="button"
                  onClick={handleRejectAllOptional}
                  className="w-full bg-[#073763] hover:bg-[#0A4A84] text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  Reject all optional
                </button>

                <button
                  type="button"
                  onClick={handleSaveMyChoices}
                  className="w-full bg-white hover:bg-[#F5F8FC] text-[#0E2F52] border border-gray-200 font-bold text-xs sm:text-sm py-3 px-4 rounded-xl transition-colors cursor-pointer"
                >
                  Save my choices
                </button>
              </div>

              <div
                role="status"
                aria-live="polite"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/80 px-4 py-3 text-xs text-gray-600 leading-relaxed"
              >
                {savedNotice}
              </div>
            </div>
          </div>

          <p className="text-center text-[11px] text-gray-500 mt-4">
            Rejecting optional cookies never blocks the core site. This link
            stays in the footer, so you can change or withdraw your choices
            whenever you like.
          </p>
        </div>
      </section>

      <section
        id="about-cookies"
        aria-label="What cookies are"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ABOUT COOKIES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What cookies are
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Cookies and similar technologies are small files or signals a site
              can store on, or read from, your device.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ABOUT_COOKIE_CARDS.map((card) => {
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
        id="categories"
        aria-label="The purposes we group cookies into"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                CATEGORIES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              The purposes we group cookies into
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We group by what a cookie is for, so you can decide by purpose.
              Only strictly necessary cookies are set without consent.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3.5">
            {COOKIE_PURPOSE_ITEMS.map((item) => {
              const isOpen = openPurposeId === item.id;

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
                    onClick={() => handleTogglePurpose(item.id)}
                    className="w-full px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                      {item.title}{" "}
                      <span className="font-normal text-gray-500">
                        &mdash; {item.badgeText}
                      </span>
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
                      {item.details}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="your-browser"
        aria-label="Control cookies in your browser too"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                YOUR BROWSER
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Control cookies in your browser too
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Alongside the settings on this page, your browser gives you extra
              control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BROWSER_CONTROL_CARDS.map((card) => {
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
        id="version"
        aria-label="Keeping this policy current"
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
              Keeping this policy current
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed mb-5">
              This policy is dated and version-controlled. If what we use or why
              changes, we update the policy and, where the law requires, ask for
              your consent again.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200/90 px-4 py-1.5 text-xs font-bold text-[#0E2F52]">
              <Clock className="w-3.5 h-3.5 text-[#0A3A66]" />
              <span>This policy is dated and version-controlled</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {POLICY_VERSION_CARDS.map((card) => {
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
        id="cookie-policy"
        aria-label="How this fits with our Privacy Notice"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-4 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <FileText className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                How this fits with our Privacy Notice
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This policy explains cookies and similar technologies and lets
                you control them. How we handle personal data more generally
                &mdash; including any data collected through cookies you allow
                &mdash; is set out in our Privacy Notice. Where this page and
                the operative policy differ, the operative policy and your saved
                choices in the live service govern.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Cookies, answered"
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
              Cookies, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Change your mind?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    You can update or withdraw your cookie choices at any time
                    &mdash; this page is always linked in the footer.
                  </p>

                  <Link
                    href="#cookie-settings"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Manage cookie settings</span>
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
                  src="/Images/cookie/1.png"
                  alt="Wireless router surrounded by glowing blue security locks and network icons"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {COOKIE_FAQ_ITEMS.map((item) => {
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
            {COOKIE_RELATED_PAGES.map((page) => (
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
        aria-label="Set your cookie choices"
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
                  YOU&apos;RE IN CONTROL
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Set your cookie choices
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Everything optional is off until you allow it. Accept all,
                reject all, or choose by purpose &mdash; and change your mind
                whenever you like. This page stays linked in the footer.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#cookie-settings"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Manage cookie settings</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#cookie-policy"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Read the policy</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Rejecting is as easy as accepting, and never blocks the core
                site.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
