"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  FileText,
  Info,
  Mail,
  Monitor,
  PhoneCall,
  Plus,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

function BrailleDotsIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <circle cx="9" cy="6" r="1.75" />
      <circle cx="15" cy="6" r="1.75" />
      <circle cx="9" cy="12" r="1.75" />
      <circle cx="9" cy="18" r="1.75" />
      <circle cx="15" cy="18" r="1.75" />
    </svg>
  );
}
interface AccessibleContactItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface AccessibleFormatItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ExtraSupportItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CommitmentItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

type NeedOptionId =
  | "accessible-formats"
  | "non-voice-contact"
  | "rely-on-line-for-care"
  | "extra-time-or-support";

interface NeedOptionItem {
  readonly id: NeedOptionId;
  readonly title: string;
  readonly subtitle: string;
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

const ACCESSIBLE_CONTACT_ITEMS: readonly AccessibleContactItem[] = [
  {
    id: "text-and-online",
    icon: Mail,
    title: "Text & online",
    description:
      "Contact us by email or the online help centre \u2014 no phone call needed. We\u2019ll reply in writing with a reference.",
  },
  {
    id: "relay-services",
    icon: ShieldCheck,
    title: "Relay services",
    description:
      "If you\u2019re Deaf, hard of hearing or have a speech impairment, you can reach us using Relay UK (dial 18000 before the number) with the Relay UK app or a textphone.",
  },
  {
    id: "by-phone-if-you-prefer",
    icon: PhoneCall,
    title: "By phone, if you prefer",
    description:
      "You can call us during support hours \u2014 but a voice call is never the only way to reach us. Choose what suits you.",
  },
] as const;

const ACCESSIBLE_FORMAT_ITEMS: readonly AccessibleFormatItem[] = [
  {
    id: "large-print",
    icon: FileText,
    title: "Large print",
    description: "Key documents in a larger, clearer format.",
  },
  {
    id: "braille",
    icon: BrailleDotsIcon,
    title: "Braille",
    description: "Where available, we can arrange information in braille.",
  },
  {
    id: "screen-reader-friendly",
    icon: BookOpen,
    title: "Screen-reader friendly",
    description: "Accessible digital documents that work with screen readers.",
  },
  {
    id: "easy-read-bsl",
    icon: UserRound,
    title: "Easy read / BSL",
    description:
      "Easy-read information, or British Sign Language support where we can arrange it \u2014 just ask.",
  },
] as const;

const EXTRA_SUPPORT_ITEMS: readonly ExtraSupportItem[] = [
  {
    id: "if-you-depend-on-your-line",
    icon: AlertTriangle,
    title: "If you depend on your line",
    description:
      "Tell us if you rely on your phone or broadband for a care alarm, telecare or medical equipment. We\u2019ll take it into account \u2014 especially around any changes or faults \u2014 and arrange a safety review where needed.",
  },
  {
    id: "a-nominated-helper",
    icon: UserRound,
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

const COMMITMENT_ITEMS: readonly CommitmentItem[] = [
  {
    id: "we-aim-for-wcag-2-2-aa",
    icon: ShieldCheck,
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
    id: "tell-us-if-somethings-hard",
    icon: Mail,
    title: "Tell us if something\u2019s hard",
    description:
      "If a page or document is hard to use, tell us below. Your feedback helps us fix it \u2014 we won\u2019t pretend it\u2019s perfect.",
  },
] as const;

const NEED_OPTIONS: readonly NeedOptionItem[] = [
  {
    id: "accessible-formats",
    title: "Accessible formats",
    subtitle: "Large print, braille, screen-reader, easy read",
  },
  {
    id: "non-voice-contact",
    title: "A non-voice way to contact you",
    subtitle: "Email, text or relay",
  },
  {
    id: "rely-on-line-for-care",
    title: "I rely on my line for care",
    subtitle: "Care alarm, telecare or medical equipment",
  },
  {
    id: "extra-time-or-support",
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
    id: "can-i-get-my-bills-in-large-print-or-another-format",
    question: "Can I get my bills in large print or another format?",
    answer:
      "You can ask for bills and key information in an accessible format such as large print, braille where available, screen-reader friendly digital formats, or easy read. Tell us what works for you and we\u2019ll do our best to accommodate.",
  },
  {
    id: "do-i-have-to-tell-you-my-disability-or-diagnosis",
    question: "Do I have to tell you my disability or diagnosis?",
    answer:
      "No. You don\u2019t have to share a diagnosis or medical detail \u2014 just let us know what support or format helps, and we record only what we need to help you.",
  },
  {
    id: "what-if-i-rely-on-my-line-for-care-alarm-or-medical-equipment",
    question:
      "What if I rely on my line for a care alarm or medical equipment?",
    answer:
      "Let us know so we can take it into account \u2014 especially around changes, faults or power cuts \u2014 and arrange a safety review where needed. In an emergency, always call 999 (or 112) from a mobile.",
  },
  {
    id: "can-someone-else-help-manage-my-account-for-me",
    question: "Can someone else help manage my account for me?",
    answer:
      "Yes, with your permission you can nominate someone to help manage your account or deal with us on your behalf, and we verify authority to keep your account protected.",
  },
  {
    id: "how-accessible-is-your-website",
    question: "How accessible is your website?",
    answer:
      "We design and test towards WCAG 2.2 AA, focusing on clear text, contrast, keyboard navigation and screen-reader support, and welcome feedback when something is hard to use.",
  },
] as const;

const ACCESSIBILITY_RELATED_PAGES: readonly AccessibilityRelatedPageItem[] = [
  { title: "Tell us your needs", href: "#tell-us-your-needs" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Emergency Calling Guidance", href: "/emergency-calling-guidance" },
  {
    title: "Moving to Digital Voice",
    href: "/moving-to-digital-voice",
  },
  { title: "Help & Troubleshooting", href: "/help-centre-faqs" },
  { title: "Privacy Notice", href: "/privacy-notice" },
] as const;

export default function AccessibilitySupportSections() {
  const [selectedNeeds, setSelectedNeeds] = useState<readonly NeedOptionId[]>(
    [],
  );
  const [name, setName] = useState("");
  const [contactMethod, setContactMethod] = useState("");
  const [notes, setNotes] = useState("");
  const [consentChecked, setConsentChecked] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "do-i-have-to-phone-you",
  );

  const handleToggleNeed = (needId: NeedOptionId) => {
    setSelectedNeeds((prev) =>
      prev.includes(needId)
        ? prev.filter((item) => item !== needId)
        : [...prev, needId],
    );
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!contactMethod.trim()) {
      setSubmitStatus(
        "Please let us know how to reach you (email, text or relay) so we can follow up.",
      );
      return;
    }

    if (!consentChecked) {
      setSubmitStatus(
        "Please tick the confirmation box to agree to be contacted about your accessibility needs.",
      );
      return;
    }

    setSubmitStatus(
      `Your accessibility support note has been prepared for ${contactMethod.trim()}. We do not require a diagnosis and will follow up in the way you prefer.`,
    );
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Accessibility support sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 lg:gap-16 overflow-x-auto py-4 no-scrollbar">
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
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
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
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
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
            {ACCESSIBLE_CONTACT_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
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

          <p className="text-center text-[11px] text-gray-400 mt-5 leading-relaxed">
            Relay UK is an independent service &mdash; availability and any
            charges are set by the service provider, not us. We&apos;ll never
            make a voice call your only option.
          </p>
        </div>
      </section>

      <section
        id="accessible-formats"
        aria-label="Information in a format that works for you"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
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
              Information in a format that works
              <br />
              for you
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Ask us for bills and key information in an accessible format. Tell
              us what helps and we&apos;ll do our best to provide it.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACCESSIBLE_FORMAT_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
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

          <p className="text-center text-[11px] text-gray-400 mt-5 leading-relaxed">
            Tell us what works for you using the form below. We&apos;ll do our
            best to accommodate, and we&apos;ll be honest if something
            isn&apos;t available.
          </p>
        </div>
      </section>

      <section
        id="extra-support"
        aria-label="Extra support if you need it"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {EXTRA_SUPPORT_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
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

          <div className="bg-[#EEF5FC] border border-[#DCE8F5] rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5 mb-6">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                You decide what to share
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                You don&apos;t have to give us a diagnosis or medical detail
                &mdash; just tell us what support helps. We record only what we
                need to help you, we keep it confidential, and we won&apos;t
                reveal your circumstances to anyone who shouldn&apos;t see them.
              </p>
            </div>
          </div>

          <div className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#7C2D12]">
                Power cuts, 999 and critical devices
              </h3>
              <p className="text-xs text-[#7C2D12]/85 leading-relaxed">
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
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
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
            {COMMITMENT_ITEMS.map((item) => {
              const IconComponent = item.icon;

              return (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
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
        id="tell-us-your-needs"
        aria-label="Tell us how we can help"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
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
            onSubmit={handleFormSubmit}
            className="max-w-3xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-5"
          >
            <div>
              <span className="block text-xs font-bold text-[#0E2F52] mb-3">
                What would help?{" "}
                <span className="font-normal text-gray-400">
                  (optional &mdash; tick any)
                </span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {NEED_OPTIONS.map((option) => {
                  const isSelected = selectedNeeds.includes(option.id);

                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleToggleNeed(option.id)}
                      className={`rounded-xl px-4 py-3 flex items-start gap-3 text-left transition-all cursor-pointer border ${
                        isSelected
                          ? "bg-[#EEF5FC] border-[#0A3A66]"
                          : "bg-white border-gray-200/90 hover:border-gray-300"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded-sm mt-0.5 shrink-0 flex items-center justify-center border ${
                          isSelected
                            ? "border-[#073763] bg-[#073763] text-white"
                            : "border-gray-300 bg-white"
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>

                      <div>
                        <span className="block text-xs font-bold text-[#0E2F52] leading-snug">
                          {option.title}
                        </span>
                        <span className="block text-[11px] text-gray-500 mt-0.5 leading-snug">
                          {option.subtitle}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="accessibility-name-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="accessibility-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="accessibility-contact-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  How to reach you{" "}
                  <span className="font-normal text-gray-400">
                    (email or preferred way)
                  </span>
                </label>
                <input
                  id="accessibility-contact-input"
                  type="text"
                  value={contactMethod}
                  onChange={(e) => setContactMethod(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="accessibility-notes-textarea"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                What would help?{" "}
                <span className="font-normal text-gray-400">(optional)</span>
              </label>
              <textarea
                id="accessibility-notes-textarea"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us what support or format works for you. You don't need to share any medical or diagnosis details."
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <label className="rounded-xl border border-gray-200/90 bg-white px-4 py-3 flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#073763] focus:ring-[#0A3A66] shrink-0"
              />
              <span className="text-[11px] text-gray-600 leading-relaxed">
                <strong className="font-bold text-[#0E2F52]">
                  I agree to be contacted about my accessibility needs
                </strong>{" "}
                We&apos;ll use your details only to help with this, in line with
                our Privacy Notice, and keep it confidential. This box is not
                pre-ticked.
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Send to our team</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                You&apos;ll get a reference. We&apos;ll reply in the way you
                prefer where we can.
              </span>
            </div>

            {submitStatus && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {submitStatus}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Accessibility, answered"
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
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/5.png"
                  alt="Colleagues collaborating around a laptop in an accessible workspace"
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
            {ACCESSIBILITY_RELATED_PAGES.map((page) => (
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
        aria-label="Let's make Zoiko work for you"
        className="w-full bg-white pt-20 pb-20 px-4 sm:px-6 lg:px-8"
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
                Let&apos;s make Zoiko work for
                <br />
                you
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
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
    </div>
  );
}
