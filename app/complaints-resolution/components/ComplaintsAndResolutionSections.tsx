"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  FileText,
  Info,
  Mail,
  PhoneCall,
  Plus,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";

interface ComplaintRouteItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface ComplaintProcessStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

interface AdrCardItem {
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
  readonly linkLabel?: string;
  readonly href?: string;
}

interface ComplaintFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface ComplaintRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const COMPLAINT_ROUTES: readonly ComplaintRouteItem[] = [
  {
    id: "online-email",
    icon: Mail,
    title: "Online / email",
    description:
      "Use the form below or the online help centre. You can do this any time, and we\u2019ll reply by email with a reference.",
  },
  {
    id: "by-phone",
    icon: PhoneCall,
    title: "By phone",
    description:
      "Call us during support hours on +44 (0)20 7164 6399 and say you\u2019d like to raise a complaint.",
  },
  {
    id: "by-post",
    icon: Building2,
    title: "By post",
    description:
      "Write to us at our registered office (Company No. 15021457). For anything time-sensitive, online or phone is quicker.",
  },
] as const;

const COMPLAINT_PROCESS_STEPS: readonly ComplaintProcessStepItem[] = [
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

const ADR_CARDS: readonly AdrCardItem[] = [
  {
    id: "when-you-can-escalate",
    icon: ShieldCheck,
    title: "When you can escalate",
    description:
      "For a qualifying complaint, you can usually go to an independent ADR scheme once it\u2019s been open for six weeks without resolution (for complaints raised on or after 8 July 2025), or sooner if we reach deadlock.",
  },
  {
    id: "what-deadlock-means",
    icon: FileText,
    title: "What \u201cdeadlock\u201d means",
    description:
      "If we can\u2019t resolve things, we\u2019ll issue a deadlock letter so you can take your complaint to the relevant ADR scheme straight away.",
  },
  {
    id: "independent-and-free-to-you",
    icon: UserRound,
    title: "Independent & free to you",
    description:
      "ADR is an independent service that reviews unresolved complaints. We\u2019ll tell you which scheme applies and how to contact it \u2014 the scheme decides eligibility under its own rules.",
  },
] as const;

const EXTRA_SUPPORT_CARDS: readonly ExtraSupportItem[] = [
  {
    id: "accessible-routes",
    icon: Mail,
    title: "Accessible routes",
    description:
      "You never have to use the online form. Reach us by phone, post, or an accessible route \u2014 tell us if you need a different format or extra help.",
  },
  {
    id: "someone-to-help",
    icon: UserRound,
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
    linkLabel: "Accessibility Support",
    href: "/accessibility-support",
  },
] as const;

const COMPLAINT_FAQ_ITEMS: readonly ComplaintFaqItem[] = [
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
      "We don\u2019t promise a fixed resolution time on this page \u2014 we\u2019ll give you realistic expectations when you raise it, and any regulated timescales apply.",
  },
  {
    id: "what-if-we-cant-agree",
    question: "What if we can\u2019t agree?",
    answer:
      "Let us know so we can review again. If we reach deadlock or the complaint isn\u2019t resolved within the applicable timeframe, you can escalate to an independent ADR scheme.",
  },
  {
    id: "does-complaining-affect-my-service",
    question: "Does complaining affect my service?",
    answer:
      "No. Raising a complaint or escalating to an independent ADR scheme will not affect your service or your other rights.",
  },
  {
    id: "can-someone-complain-on-my-behalf",
    question: "Can someone complain on my behalf?",
    answer:
      "Yes, with your permission a nominated person can raise or manage a complaint on your behalf, subject to verification to protect your account.",
  },
  {
    id: "is-this-the-right-place-for-an-emergency",
    question: "Is this the right place for an emergency?",
    answer:
      "No. This page is not an emergency service \u2014 if there is an emergency or immediate danger, call 999.",
  },
] as const;

const COMPLAINT_RELATED_PAGES: readonly ComplaintRelatedPageItem[] = [
  { title: "Raise a complaint", href: "#raise-a-complaint" },
  { title: "Contact Support", href: "/contact-us" },
  { title: "Report a Fault", href: "/report-a-fault" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
  { title: "Accessibility Support", href: "/accessibility-support" },
  { title: "Privacy Notice", href: "/privacy-notice" },
] as const;

export default function ComplaintsAndResolutionSections() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [details, setDetails] = useState("");
  const [consent, setConsent] = useState(false);
  const [formMessage, setFormMessage] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "how-do-i-make-a-complaint",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleComplaintSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!details.trim()) {
      setFormMessage(
        "Please tell us what went wrong and what outcome you are looking for (without passwords or card details).",
      );
      return;
    }

    if (!consent) {
      setFormMessage(
        "Please tick the confirmation box to agree to be contacted about this complaint.",
      );
      return;
    }

    setFormMessage(
      `Complaint details prepared${name.trim() ? ` for ${name.trim()}` : ""}${email.trim() ? ` (${email.trim()})` : ""}. We will log this with a complaint reference and follow up.`,
    );
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Complaints and resolution sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-12 lg:gap-16 overflow-x-auto py-4 no-scrollbar">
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
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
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
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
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
            {COMPLAINT_ROUTES.map((route) => {
              const IconComponent = route.icon;

              return (
                <div
                  key={route.id}
                  className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                      {route.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                      {route.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-5 leading-relaxed">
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
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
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
            {COMPLAINT_PROCESS_STEPS.map((step, index) => (
              <div
                key={step.stepNumber}
                className="relative flex items-start gap-4"
              >
                {index < COMPLAINT_PROCESS_STEPS.length - 1 && (
                  <span
                    className="hidden sm:block absolute left-3.5 top-8 bottom-[-18px] w-px bg-gray-200"
                    aria-hidden="true"
                  />
                )}

                <div className="w-7 h-7 rounded-full bg-[#073763] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 relative z-10">
                  {step.stepNumber}
                </div>

                <div className="space-y-0.5">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-8 leading-relaxed">
            We don&apos;t promise a fixed resolution time on this page &mdash;
            we&apos;ll give you realistic expectations when you raise it, and
            any regulated timescales apply.
          </p>
        </div>
      </section>

      <section
        id="independent-adr"
        aria-label="Taking it further — independent resolution"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                INDEPENDENT ADR
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Taking it further &mdash; independent
              <br />
              resolution
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              If we can&apos;t resolve your complaint between us, you don&apos;t
              have to accept that as the end.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {ADR_CARDS.map((card) => {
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

          <div className="bg-[#EEF5FC] border border-[#DCE8F5] rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                We won&apos;t get in the way
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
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
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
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

                  {card.linkLabel && card.href && (
                    <div className="pt-3">
                      <Link
                        href={card.href}
                        className="text-xs font-bold text-[#0A3A66] hover:underline"
                      >
                        {card.linkLabel}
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
        id="raise-a-complaint"
        aria-label="Tell us what went wrong"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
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
            onSubmit={handleComplaintSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="complaint-name-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="complaint-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="complaint-email-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="complaint-email-input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="complaint-phone-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Phone{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="complaint-phone-input"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="complaint-order-input"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Account / order number{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="complaint-order-input"
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="complaint-details-textarea"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                What went wrong, and what would you like us to do?
              </label>
              <textarea
                id="complaint-details-textarea"
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell us what happened, when, and the outcome you're looking for (don't include passwords or card details)."
                className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
              />
            </div>

            <button
              type="button"
              aria-pressed={consent}
              onClick={() => setConsent((prev) => !prev)}
              className="w-full rounded-xl border border-gray-200/90 bg-white px-4 py-3 flex items-start gap-3 text-left cursor-pointer hover:border-gray-300 transition-colors"
            >
              <span
                aria-hidden="true"
                className={`w-4 h-4 rounded-sm mt-0.5 shrink-0 flex items-center justify-center border ${
                  consent
                    ? "border-[#073763] bg-[#073763] text-white"
                    : "border-gray-300 bg-white"
                }`}
              >
                {consent && <Check className="w-3 h-3 stroke-[3]" />}
              </span>

              <span className="text-[11px] text-gray-600 leading-relaxed">
                <strong className="font-bold text-[#0E2F52]">
                  I agree to be contacted about this complaint
                </strong>{" "}
                We&apos;ll use your details to handle your complaint, in line
                with our Privacy Notice. This box is not pre-ticked.
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Raise my complaint</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                You&apos;ll get a complaint reference. We&apos;ll reply by
                email.
              </span>
            </div>

            {formMessage && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {formMessage}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Complaints, answered"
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
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/10.png"
                  alt="Digital checklist and complaint tracking interface on a glowing blue screen"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {COMPLAINT_FAQ_ITEMS.map((item) => {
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
            {COMPLAINT_RELATED_PAGES.map((page) => (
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
        aria-label="Tell us what went wrong"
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
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
    </div>
  );
}
