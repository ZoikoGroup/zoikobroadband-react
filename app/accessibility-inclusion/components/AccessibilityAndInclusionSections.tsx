"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  Calendar,
  Clock,
  FileText,
  Info,
  KeyRound,
  Mail,
  Monitor,
  Phone,
  Shield,
  User,
} from "lucide-react";

interface AccessibleContactCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AccessibleFormatCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ExtraSupportCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CommitmentCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface StatementCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface NeedOptionItem {
  readonly id: keyof NeedCheckboxes;
  readonly title: string;
  readonly subtitle: string;
}

interface NeedCheckboxes {
  accessibleFormats: boolean;
  nonVoiceContact: boolean;
  relyOnLineForCare: boolean;
  extraTimeOrSupport: boolean;
}

interface AccessibilityFormState {
  needs: NeedCheckboxes;
  name: string;
  contactMethod: string;
  details: string;
  agreedToContact: boolean;
}

interface AccessibilityFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface AccessibilityRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const ACCESSIBLE_CONTACT_CARDS: readonly AccessibleContactCardItem[] = [
  {
    id: "text-and-online",
    icon: Mail,
    title: "Text & online",
    description:
      "Contact us by email or the online help centre \u2014 no phone call needed. We\u2019ll reply in writing with a reference.",
  },
  {
    id: "relay-services",
    icon: Phone,
    title: "Relay services",
    description:
      "If you\u2019re Deaf, hard of hearing or have a speech impairment, you can reach us using Relay UK (dial 18000 before the number) with the Relay UK app or a textphone.",
  },
  {
    id: "by-phone-if-you-prefer",
    icon: Phone,
    title: "By phone, if you prefer",
    description:
      "You can call us during support hours \u2014 but a voice call is never the only way to reach us. Choose what suits you.",
  },
] as const;

const ACCESSIBLE_FORMAT_CARDS: readonly AccessibleFormatCardItem[] = [
  {
    id: "large-print",
    icon: FileText,
    title: "Large print",
    description: "Key documents in a larger, clearer format.",
  },
  {
    id: "braille",
    icon: FileText,
    title: "Braille",
    description: "Where available, we can arrange information in braille.",
  },
  {
    id: "screen-reader-friendly",
    icon: FileText,
    title: "Screen-reader friendly",
    description: "Accessible digital documents that work with screen readers.",
  },
  {
    id: "easy-read-bsl",
    icon: User,
    title: "Easy read / BSL",
    description:
      "Easy-read information, or British Sign Language support where we can arrange it \u2014 just ask.",
  },
] as const;

const EXTRA_SUPPORT_CARDS: readonly ExtraSupportCardItem[] = [
  {
    id: "depend-on-your-line",
    icon: AlertTriangle,
    title: "If you depend on your line",
    description:
      "Tell us if you rely on your phone or broadband for a care alarm, telecare or medical equipment. We\u2019ll take it into account \u2014 especially around any changes or faults \u2014 and arrange a safety review where needed.",
  },
  {
    id: "nominated-helper",
    icon: User,
    title: "A nominated helper",
    description:
      "With your permission, you can nominate someone to help manage your account or deal with us on your behalf \u2014 we\u2019ll verify this to protect you.",
  },
  {
    id: "extra-time-and-flexibility",
    icon: Calendar,
    title: "Extra time & flexibility",
    description:
      "Tell us if you need more time, extra explanation, or a particular way of working. We\u2019ll do what we reasonably can to help.",
  },
] as const;

const COMMITMENT_CARDS: readonly CommitmentCardItem[] = [
  {
    id: "wcag-2-2-aa",
    icon: Shield,
    title: "We aim for WCAG 2.2 AA",
    description:
      "We design and test towards the WCAG 2.2 AA accessibility standard, and keep working to improve.",
  },
  {
    id: "built-to-be-usable",
    icon: Monitor,
    title: "Built to be usable",
    description:
      "Clear text, good contrast, keyboard navigation and screen-reader support are part of how we build pages.",
  },
  {
    id: "tell-us-if-something-is-hard",
    icon: Mail,
    title: "Tell us if something\u2019s hard",
    description:
      "If a page or document is hard to use, tell us below. Your feedback helps us fix it \u2014 we won\u2019t pretend it\u2019s perfect.",
  },
] as const;

const STATEMENT_CARDS: readonly StatementCardItem[] = [
  {
    id: "target-not-certificate",
    icon: Shield,
    title: "A target, not a certificate",
    description:
      "We aim to meet WCAG 2.2 AA and test towards it. That\u2019s a goal we work to \u2014 we don\u2019t display a conformance badge or claim certified compliance we can\u2019t evidence.",
  },
  {
    id: "known-issues-openly",
    icon: Clock,
    title: "Known issues, openly",
    description:
      "Some pages or documents may not yet be fully accessible. Where we know of an issue, we work to fix it and offer an accessible alternative in the meantime.",
  },
  {
    id: "tell-us-and-escalate",
    icon: Mail,
    title: "Tell us & escalate",
    description:
      "Report an accessibility barrier using the form below. If we don\u2019t put it right, you can raise it through our complaints route and, where eligible, independent resolution.",
  },
] as const;

const NEED_OPTIONS: readonly NeedOptionItem[] = [
  {
    id: "accessibleFormats",
    title: "Accessible formats",
    subtitle: "Large print, braille, screen-reader, easy read",
  },
  {
    id: "nonVoiceContact",
    title: "A non-voice way to contact you",
    subtitle: "Email, text or relay",
  },
  {
    id: "relyOnLineForCare",
    title: "I rely on my line for care",
    subtitle: "Care alarm, telecare or medical equipment",
  },
  {
    id: "extraTimeOrSupport",
    title: "Extra time or support",
    subtitle: "Or something else \u2014 tell us below",
  },
] as const;

const ACCESSIBILITY_FAQ_ITEMS: readonly AccessibilityFaqItem[] = [
  {
    id: "do-i-have-to-phone-you",
    question: "Do I have to phone you?",
    answer:
      "No. You can reach us by email or online, or use Relay UK if you\u2019re Deaf, hard of hearing or have a speech impairment. A voice call is never the only way to contact us.",
  },
  {
    id: "can-i-get-bills-in-large-print-or-another-format",
    question: "Can I get my bills in large print or another format?",
    answer:
      "Yes, you can ask us for bills and key information in an accessible format that works for you, and we\u2019ll do our best to arrange what\u2019s available.",
  },
  {
    id: "do-i-have-to-tell-you-my-disability-or-diagnosis",
    question: "Do I have to tell you my disability or diagnosis?",
    answer:
      "No. You don\u2019t have to give us a diagnosis or medical detail \u2014 just tell us what support or format helps.",
  },
  {
    id: "what-if-i-rely-on-my-line-for-care-alarm-or-medical-equipment",
    question:
      "What if I rely on my line for a care alarm or medical equipment?",
    answer:
      "Tell us so we can take it into account \u2014 especially around changes or faults \u2014 and keep a backup such as a charged mobile for power cuts or outages.",
  },
  {
    id: "can-someone-help-manage-my-account-for-me",
    question: "Can someone help manage my account for me?",
    answer:
      "Yes. With your permission, a nominated person can help deal with us on your behalf once we verify your authority to protect your account.",
  },
  {
    id: "how-accessible-is-your-website",
    question: "How accessible is your website?",
    answer:
      "We aim for WCAG 2.2 AA across our website and keep working to improve usability, contrast, keyboard access and screen-reader support.",
  },
] as const;

const ACCESSIBILITY_RELATED_PAGES: readonly AccessibilityRelatedPageItem[] = [
  { title: "Tell us your needs", href: "#tell-us-your-needs" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
  { title: "Cookie Policy & Settings", href: "/cookies-policy" },
  { title: "Complaints & Resolution", href: "/complaints-resolution" },
  { title: "Privacy Notice", href: "/privacy-notice" },
] as const;

export default function AccessibilityAndInclusionSections() {
  const [formState, setFormState] = useState<AccessibilityFormState>({
    needs: {
      accessibleFormats: false,
      nonVoiceContact: false,
      relyOnLineForCare: false,
      extraTimeOrSupport: false,
    },
    name: "",
    contactMethod: "",
    details: "",
    agreedToContact: false,
  });

  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "do-i-have-to-phone-you",
  );

  const handleToggleNeed = (key: keyof NeedCheckboxes) => {
    setFormState((prev) => ({
      ...prev,
      needs: {
        ...prev.needs,
        [key]: !prev.needs[key],
      },
    }));
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleSubmitNeeds = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formState.name.trim() || !formState.contactMethod.trim()) {
      setSubmittedNotice(
        "Please enter your name and how to reach you before sending.",
      );
      return;
    }

    if (!formState.agreedToContact) {
      setSubmittedNotice(
        "Please tick the box to confirm we may contact you about your accessibility needs.",
      );
      return;
    }

    setSubmittedNotice(
      "Your preferences have been recorded locally in this preview. In the live service, a reference is logged and our team replies using your preferred contact route.",
    );
  };

  return (
    <>
      <nav
        aria-label="Accessibility and inclusion sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-9 lg:gap-12 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#accessible-ways-to-reach-us"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Accessible contact
            </Link>
            <Link
              href="#accessible-formats"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Accessible formats
            </Link>
            <Link
              href="#extra-support"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Extra support
            </Link>
            <Link
              href="#our-commitment"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Our commitment
            </Link>
            <Link
              href="#accessibility-statement"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Accessibility statement
            </Link>
            <Link
              href="#tell-us-your-needs"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Tell us your needs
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
        aria-label="Honest about what we can offer"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Honest about what we can offer
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                We&apos;ll explain the accessible options and extra support
                available, and do our best to meet your needs. We won&apos;t
                promise a specific response time, an interpreter, particular
                equipment, a &ldquo;priority&rdquo; guarantee, or a free or
                discounted service unless it genuinely applies to you &mdash;
                and we&apos;ll never require a diagnosis or reveal your personal
                circumstances.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="accessible-ways-to-reach-us"
        aria-label="Accessible ways to reach us"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ACCESSIBLE CONTACT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Accessible ways to reach us
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              You can always reach us without a voice call. Use whichever works
              for you.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ACCESSIBLE_CONTACT_CARDS.map((card) => {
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

          <p className="text-center text-[11px] text-gray-500 mt-5 max-w-2xl mx-auto leading-relaxed">
            Relay UK is an independent service &mdash; availability and any
            charges are set by the service provider, not us. We&apos;ll never
            make a voice call your only option.
          </p>
        </div>
      </section>

      <section
        id="accessible-formats"
        aria-label="Information in a format that works for you"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ACCESSIBLE FORMATS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Information in a format that works for you
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Ask us for bills and key information in an accessible format. Tell
              us what helps and we&apos;ll do our best to provide it.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ACCESSIBLE_FORMAT_CARDS.map((card) => {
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

          <p className="text-center text-[11px] text-gray-500 mt-5 max-w-2xl mx-auto leading-relaxed">
            Tell us what works for you using the form below. We&apos;ll do our
            best to accommodate, and we&apos;ll be honest if something
            isn&apos;t available.
          </p>
        </div>
      </section>

      <section
        id="extra-support"
        aria-label="Extra support if you need it"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                EXTRA SUPPORT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Extra support if you need it
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If you rely on your service, or things are harder for any reason
              &mdash; temporarily or long term &mdash; we want to take account
              of that.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EXTRA_SUPPORT_CARDS.map((card) => {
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

          <div className="mt-6 bg-[#F5F8FC] border border-gray-200/80 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#E6EFF8] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                You decide what to share
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                You don&apos;t have to give us a diagnosis or medical detail
                &mdash; just tell us what support helps. We record only what we
                need to help you, we keep it confidential, and we won&apos;t
                reveal your circumstances to anyone who shouldn&apos;t see them.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Power cuts, 999 and critical devices"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF4F2] border border-[#F3C6BE] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FCE3DE] text-[#B93829] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7F1D1D] leading-snug">
                Power cuts, 999 and critical devices
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7F1D1D]/85 leading-relaxed">
                A digital phone needs power and broadband, so it may not work in
                a power cut &mdash; including for 999. Keep a backup such as a
                charged mobile. If you use a care alarm, telecare or medical
                equipment on the line, tell us so we can plan safely &mdash; and
                in an emergency, call 999 (or 112) from a mobile.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="our-commitment"
        aria-label="Our accessibility commitment"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                OUR COMMITMENT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Our accessibility commitment
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We want our website and service to be usable by as many people as
              possible.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMMITMENT_CARDS.map((card) => {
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
        id="accessibility-statement"
        aria-label="Our accessibility statement"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ACCESSIBILITY STATEMENT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Our accessibility statement
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed mb-5">
              An honest statement of where we are &mdash; what we aim for, what
              we know isn&apos;t perfect yet, and how to tell us.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-white border border-gray-200/90 px-4 py-1.5 text-xs font-bold text-[#0E2F52]">
              <Clock className="w-3.5 h-3.5 text-[#0A3A66]" />
              <span>This statement is dated and version-controlled</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STATEMENT_CARDS.map((card) => {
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

          <div className="mt-6 bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <KeyRound className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Help from someone you trust
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                You can ask a family member, carer or friend to help you deal
                with us, where you&apos;ve authorised it. We&apos;ll confirm
                your authority first to protect your account &mdash; we never
                add someone to your account by default, and you can change or
                remove it at any time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="tell-us-your-needs"
        aria-label="Tell us how we can help"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                TELL US YOUR NEEDS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Tell us how we can help
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Let us know what support or format works for you. You don&apos;t
              have to share a diagnosis &mdash; just what helps. We&apos;ll
              follow up with a reference.
            </p>
          </div>

          <form
            onSubmit={handleSubmitNeeds}
            className="max-w-3xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div>
              <p className="text-xs font-bold text-[#0E2F52] mb-2.5">
                What would help?{" "}
                <span className="font-normal text-gray-500">
                  (optional &mdash; tick any)
                </span>
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NEED_OPTIONS.map((option) => {
                  const checked = formState.needs[option.id];

                  return (
                    <label
                      key={option.id}
                      className={`rounded-xl border px-4 py-3 flex items-start gap-3 cursor-pointer transition-colors ${
                        checked
                          ? "bg-[#F8FAFC] border-[#0A3A66]/40"
                          : "bg-white border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => handleToggleNeed(option.id)}
                        className="mt-0.5 h-4 w-4 rounded-full border-gray-300 text-[#0A3A66] focus:ring-[#0A3A66] cursor-pointer"
                      />
                      <span className="min-w-0">
                        <span className="block text-xs font-bold text-[#0E2F52] leading-snug">
                          {option.title}
                        </span>
                        <span className="block text-[11px] text-gray-500 mt-0.5 leading-snug">
                          {option.subtitle}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="access-name"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="access-name"
                  type="text"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="access-contact"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  How to reach you{" "}
                  <span className="font-normal text-gray-400">
                    (email or preferred way)
                  </span>
                </label>
                <input
                  id="access-contact"
                  type="text"
                  value={formState.contactMethod}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      contactMethod: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="access-details"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                What would help?{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <textarea
                id="access-details"
                rows={3}
                value={formState.details}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, details: e.target.value }))
                }
                placeholder="Tell us what support or format works for you. You don't need to share any medical or diagnosis details."
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-gray-200/80 px-4 py-3.5 flex items-start gap-3">
              <input
                id="access-consent"
                type="checkbox"
                checked={formState.agreedToContact}
                onChange={(e) =>
                  setFormState((prev) => ({
                    ...prev,
                    agreedToContact: e.target.checked,
                  }))
                }
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#0A3A66] focus:ring-[#0A3A66] cursor-pointer"
              />
              <label
                htmlFor="access-consent"
                className="text-xs leading-relaxed cursor-pointer"
              >
                <span className="font-bold text-[#0E2F52] block">
                  I agree to be contacted about my accessibility needs
                </span>
                <span className="text-gray-500">
                  We&apos;ll use your details only to help with this, in line
                  with our Privacy Notice, and keep it confidential. This box is
                  not pre-ticked.
                </span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer group"
              >
                <span>Send to our team</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </button>

              <span className="text-[11px] text-gray-500">
                You&apos;ll get a reference. We&apos;ll reply in the way you
                prefer where we can.
              </span>
            </div>

            {submittedNotice && (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl bg-[#EEF4FA] border border-[#0A3A66]/20 px-4 py-3 text-xs font-medium text-[#0E2F52]"
              >
                {submittedNotice}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Accessibility, answered"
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
              Accessibility, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Need a hand?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Tell us what works for you &mdash; a format, a non-voice
                    contact route, or extra support. You don&apos;t have to
                    share a diagnosis.
                  </p>

                  <Link
                    href="#tell-us-your-needs"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Tell us your needs</span>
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
                  src="/Images/access/1.png"
                  alt="Colleagues supporting a team member seated in a wheelchair at a laptop in an office"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {ACCESSIBILITY_FAQ_ITEMS.map((item) => {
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
            {ACCESSIBILITY_RELATED_PAGES.map((page) => (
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
        aria-label="Let's make Zoiko work for you"
        className="w-full bg-white text-white font-sans antialiased overflow-x-hidden pt-4 pb-20 px-4 sm:px-6 lg:px-8"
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
                  WE&apos;RE HERE TO HELP
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Let&apos;s make Zoiko work for you
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Tell us what support or format helps, choose a contact route
                that works for you, and let us know if you rely on your service.
                You don&apos;t have to share a diagnosis &mdash; and for an
                emergency, always call 999.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#tell-us-your-needs"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Tell us your needs</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#accessible-ways-to-reach-us"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Accessible ways to reach us</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                We&apos;ll do our best to accommodate &mdash; and be honest
                where something isn&apos;t available. Not an emergency service:
                call 999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
