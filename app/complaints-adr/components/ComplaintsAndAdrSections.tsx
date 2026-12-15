"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Briefcase,
  Clock,
  Info,
  Mail,
  Phone,
  Shield,
  User,
} from "lucide-react";

interface RaiseRouteCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ProcessStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

interface AdrDetailCardItem {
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

interface ComplaintsFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface ComplaintsRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

interface ComplaintFormState {
  name: string;
  email: string;
  phone: string;
  referenceNumber: string;
  details: string;
  agreedToContact: boolean;
}

const RAISE_ROUTE_CARDS: readonly RaiseRouteCardItem[] = [
  {
    id: "online-email",
    icon: Mail,
    title: "Online / email",
    description:
      "Use the form below or the online help centre. You can do this any time, and we\u2019ll reply by email with a reference.",
  },
  {
    id: "by-phone",
    icon: Phone,
    title: "By phone",
    description:
      "Call us during support hours on +44 (0)20 7164 6399 and say you\u2019d like to raise a complaint.",
  },
  {
    id: "by-post",
    icon: Briefcase,
    title: "By post",
    description:
      "Write to us at our registered office (Company No. 15021457). For anything time-sensitive, online or phone is quicker.",
  },
] as const;

const PROCESS_STEPS: readonly ProcessStepItem[] = [
  {
    stepNumber: "1",
    title: "We acknowledge it",
    description:
      "We confirm we\u2019ve received your complaint and log it with a reference, so it\u2019s tracked separately from a general query.",
  },
  {
    stepNumber: "2",
    title: "We investigate",
    description:
      "We look into what happened, gather what we need, and keep you updated. We\u2019ll aim to resolve it as quickly as we reasonably can.",
  },
  {
    stepNumber: "3",
    title: "We put things right",
    description:
      "We explain our findings and what we\u2019ll do to resolve it. If you\u2019re happy, the complaint is closed with a record you can refer to.",
  },
  {
    stepNumber: "4",
    title: "If you\u2019re still not satisfied",
    description:
      "Tell us \u2014 we\u2019ll look again. If we can\u2019t agree, or it isn\u2019t resolved in time, you can escalate to an independent scheme (below).",
  },
] as const;

const ADR_DETAIL_CARDS: readonly AdrDetailCardItem[] = [
  {
    id: "when-you-can-escalate",
    icon: Shield,
    title: "When you can escalate",
    description:
      "For a qualifying complaint, you can usually go to an independent ADR scheme once it\u2019s been open for six weeks without resolution (for qualifying complaints made on or after 8 April 2026), or sooner if we reach deadlock.",
  },
  {
    id: "what-deadlock-means",
    icon: Clock,
    title: "What \u201cdeadlock\u201d means",
    description:
      "If we can\u2019t resolve things, we\u2019ll issue a deadlock letter so you can take your complaint to the relevant ADR scheme straight away.",
  },
  {
    id: "independent-and-free-to-you",
    icon: User,
    title: "Independent & free to you",
    description:
      "ADR is an independent service that reviews unresolved complaints. We\u2019ll tell you which scheme applies and how to contact it \u2014 the scheme decides eligibility under its own rules.",
  },
] as const;

const EXTRA_SUPPORT_CARDS: readonly ExtraSupportCardItem[] = [
  {
    id: "accessible-routes",
    icon: Mail,
    title: "Accessible routes",
    description:
      "You never have to use the online form. Reach us by phone, post, or an accessible route \u2014 tell us if you need a different format or extra help.",
  },
  {
    id: "someone-to-help",
    icon: User,
    title: "Someone to help",
    description:
      "With your permission, a nominated person can raise or manage a complaint with us on your behalf. We\u2019ll verify this to protect you.",
  },
  {
    id: "extra-care",
    icon: Info,
    title: "Extra care",
    description:
      "If things are harder for any reason, tell us \u2014 we\u2019ll take your circumstances into account. See Accessibility Support.",
  },
] as const;

const COMPLAINTS_FAQ_ITEMS: readonly ComplaintsFaqItem[] = [
  {
    id: "how-do-i-make-a-complaint",
    question: "How do I make a complaint?",
    answer:
      "Use the form on this page, call us during support hours, or write to us \u2014 and say you\u2019d like to raise a complaint so we log it properly, with its own reference.",
  },
  {
    id: "how-long-will-it-take-to-resolve",
    question: "How long will it take to resolve?",
    answer:
      "We aim to resolve complaints as quickly as we reasonably can and keep you updated. For qualifying complaints made on or after 8 April 2026, independent ADR escalation is generally available after six weeks without resolution, or earlier if we reach deadlock.",
  },
  {
    id: "what-if-we-cant-agree",
    question: "What if we can\u2019t agree?",
    answer:
      "If we can\u2019t reach agreement, we can issue a deadlock letter so you can take your complaint to the relevant independent Alternative Dispute Resolution (ADR) scheme.",
  },
  {
    id: "does-complaining-affect-my-service",
    question: "Does complaining affect my service?",
    answer:
      "No. Raising a complaint or escalating to an independent ADR scheme does not affect your service or your underlying rights.",
  },
  {
    id: "can-someone-complain-on-my-behalf",
    question: "Can someone complain on my behalf?",
    answer:
      "Yes. With your permission, a nominated person can raise or manage a complaint on your behalf once we complete appropriate verification checks to protect your account.",
  },
  {
    id: "is-this-the-right-place-for-an-emergency",
    question: "Is this the right place for an emergency?",
    answer:
      "No. This page and complaint form are not an emergency service. For any life-threatening emergency, always call 999.",
  },
] as const;

const COMPLAINTS_RELATED_PAGES: readonly ComplaintsRelatedPageItem[] = [
  { title: "Raise a complaint", href: "#raise-a-complaint" },
  { title: "Contact Support", href: "/support/contact" },
  { title: "Report a Fault", href: "/support/report-fault" },
  { title: "Terms & Conditions", href: "/legal/terms-and-conditions" },
  { title: "Accessibility & Inclusion", href: "/support/accessibility" },
  { title: "Privacy Notice", href: "/legal/privacy-notice" },
] as const;

export default function ComplaintsAndAdrSections() {
  const [formState, setFormState] = useState<ComplaintFormState>({
    name: "",
    email: "",
    phone: "",
    referenceNumber: "",
    details: "",
    agreedToContact: false,
  });

  const [submittedNotice, setSubmittedNotice] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "how-do-i-make-a-complaint",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleSubmitComplaint = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.details.trim()
    ) {
      setSubmittedNotice(
        "Please complete your name, email address, and what went wrong before submitting.",
      );
      return;
    }

    if (!formState.agreedToContact) {
      setSubmittedNotice(
        "Please tick the box to confirm we may contact you about this complaint.",
      );
      return;
    }

    setSubmittedNotice(
      "Your complaint details have been recorded locally in this preview. In the live service, a complaint reference is logged and sent to your email.",
    );
  };

  return (
    <>
      <nav
        aria-label="Complaints and ADR sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#how-to-complain"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              How to complain
            </Link>
            <Link
              href="#the-process"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              The process
            </Link>
            <Link
              href="#independent-adr"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Independent ADR
            </Link>
            <Link
              href="#extra-support"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Extra support
            </Link>
            <Link
              href="#raise-a-complaint"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Raise a complaint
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
        aria-label="Your complaint is handled fairly — and independently if needed"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Your complaint is handled fairly &mdash; and independently if
                needed
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                We treat complaints separately from ordinary questions, log them
                with a reference, and work to put things right. Raising one
                doesn&apos;t affect your service or your other rights. If we
                can&apos;t resolve it, you have the right to go to an
                independent Alternative Dispute Resolution (ADR) scheme &mdash;
                we won&apos;t stand in the way. Timescales and eligibility
                follow the rules that apply to your complaint.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-to-complain"
        aria-label="How to raise a complaint"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW TO COMPLAIN
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How to raise a complaint
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Use whichever route suits you. Tell us it&apos;s a complaint so we
              log it properly, with its own reference.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {RAISE_ROUTE_CARDS.map((card) => {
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
            Helpful details: your name, a way to reach you, what went wrong, and
            what you&apos;d like us to do. An account or order number speeds
            things up but isn&apos;t required. Please don&apos;t include
            passwords or card details.
          </p>
        </div>
      </section>

      <section
        id="the-process"
        aria-label="What happens after you complain"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                THE PROCESS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What happens after you complain
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A clear, fair path &mdash; we&apos;ll keep you updated at each
              step.
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-6">
            {PROCESS_STEPS.map((step, index) => (
              <div
                key={step.stepNumber}
                className="relative flex items-start gap-4"
              >
                {index < PROCESS_STEPS.length - 1 && (
                  <span
                    className="hidden sm:block absolute left-3.5 top-8 bottom-[-24px] w-px bg-[#CBD5E1]"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10 w-7 h-7 rounded-full bg-[#0A3A66] text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {step.stepNumber}
                </div>

                <div className="min-w-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-gray-600 mt-1 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] text-gray-500 mt-8 max-w-2xl mx-auto leading-relaxed">
            We don&apos;t promise a fixed resolution time on this page &mdash;
            we&apos;ll give you realistic expectations when you raise it, and
            any regulated timescales apply.
          </p>
        </div>
      </section>

      <section
        id="independent-adr"
        aria-label="Taking it further — independent resolution"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                INDEPENDENT ADR
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Taking it further &mdash; independent resolution
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If we can&apos;t resolve your complaint between us, you don&apos;t
              have to accept that as the end.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADR_DETAIL_CARDS.map((card) => {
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
                We won&apos;t get in the way
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Escalating to ADR is your right, and using it doesn&apos;t
                affect your service. We&apos;ll confirm the applicable scheme
                and the details when they&apos;re needed, rather than guess them
                here.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="extra-support"
        aria-label="Accessible & supported complaints"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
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
              Accessible &amp; supported complaints
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Complaining should be straightforward for everyone.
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
        </div>
      </section>

      <section
        id="raise-a-complaint"
        aria-label="Tell us what went wrong"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                RAISE A COMPLAINT
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Tell us what went wrong
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              We&apos;ll log this as a complaint with its own reference,
              investigate, and follow up. For a life-threatening emergency, call
              999 &mdash; not this form.
            </p>
          </div>

          <form
            onSubmit={handleSubmitComplaint}
            className="max-w-3xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="complaint-name"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="complaint-name"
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
                  htmlFor="complaint-email"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="complaint-email"
                  type="email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="complaint-phone"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Phone{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="complaint-phone"
                  type="tel"
                  value={formState.phone}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="complaint-order"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Account / order number{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="complaint-order"
                  type="text"
                  value={formState.referenceNumber}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      referenceNumber: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="complaint-details"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                What went wrong, and what would you like us to do?
              </label>
              <textarea
                id="complaint-details"
                rows={4}
                value={formState.details}
                onChange={(e) =>
                  setFormState((prev) => ({ ...prev, details: e.target.value }))
                }
                placeholder="Tell us what happened, when, and the outcome you're looking for (don't include passwords or card details)."
                className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <div className="rounded-xl bg-[#F8FAFC] border border-gray-200/80 px-4 py-3.5 flex items-start gap-3">
              <input
                id="complaint-consent"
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
                htmlFor="complaint-consent"
                className="text-xs leading-relaxed cursor-pointer"
              >
                <span className="font-bold text-[#0E2F52] block">
                  I agree to be contacted about this complaint
                </span>
                <span className="text-gray-500">
                  We&apos;ll use your details to handle your complaint, in line
                  with our Privacy Notice. This box is not pre-ticked.
                </span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3 rounded-xl transition-colors cursor-pointer group"
              >
                <span>Raise my complaint</span>
                <span
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                >
                  &rarr;
                </span>
              </button>

              <span className="text-[11px] text-gray-500">
                You&apos;ll get a complaint reference. We&apos;ll reply by
                email.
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
        aria-label="Complaints, answered"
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
              Complaints, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Ready to raise it?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Tell us what went wrong and what you&apos;d like us to do.
                    We&apos;ll log it with a reference and keep you updated.
                  </p>

                  <Link
                    href="#raise-a-complaint"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Raise a complaint</span>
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
                  src="/Images/complaints-adr/1.png"
                  alt="Compliance network diagram showing legal scales, documents and checklist icons on a dark blue grid"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {COMPLAINTS_FAQ_ITEMS.map((item) => {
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
            {COMPLAINTS_RELATED_PAGES.map((page) => (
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
        aria-label="Tell us what went wrong"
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
                  WE&apos;LL PUT IT RIGHT
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Tell us what went wrong
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Raise a complaint and we&apos;ll log it, investigate, and work
                to resolve it &mdash; with a reference to follow. If we
                can&apos;t agree, you can escalate to an independent ADR scheme,
                and we won&apos;t stand in the way.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#raise-a-complaint"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Raise a complaint</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#independent-adr"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>About independent ADR</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                A complaint reference, not a promised outcome &mdash; and
                independent escalation is your right. Not an emergency service:
                call 999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
