"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  CornerDownRight,
  Home,
  Info,
  Minus,
  PhoneCall,
  Plus,
  Quote,
  X,
} from "lucide-react";

interface WhichAppliesCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface WorthCheckingCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface CancellationStepItem {
  readonly stepBadge: string;
  readonly badgeClassName: string;
  readonly title: string;
  readonly description: string;
}

interface CancellationFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface CancellationRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const WHICH_APPLIES_CARDS: readonly WhichAppliesCardItem[] = [
  {
    id: "switching-provider",
    icon: CornerDownRight,
    title: "Switching provider",
    description:
      "Keep your service and number by letting your new provider arrange the switch. Usually no need to cancel with us. See Switch to Zoiko / your new provider.",
  },
  {
    id: "moving-home",
    icon: Home,
    title: "Moving home",
    description:
      "You may be able to take your service with you \u2014 check availability at the new address first. See Moving Home rather than cancelling.",
  },
  {
    id: "leaving-altogether",
    icon: Minus,
    title: "Leaving altogether",
    description:
      "If you\u2019re stopping the service and not switching or moving, you can request cancellation below. We\u2019ll confirm notice, timing and any charges from your contract.",
  },
] as const;

const WORTH_CHECKING_CARDS: readonly WorthCheckingCardItem[] = [
  {
    id: "minimum-term-and-charges",
    icon: Calendar,
    title: "Minimum term & charges",
    description:
      "Leaving before your minimum term can involve early-exit charges. The amount and how it\u2019s worked out are set out in your contract.",
  },
  {
    id: "notice-period",
    icon: Clock,
    title: "Notice period",
    description:
      "There may be a notice period before your service ends. We\u2019ll confirm your end date when you request it \u2014 it may not be immediate.",
  },
  {
    id: "keeping-your-number",
    icon: PhoneCall,
    title: "Keeping your number",
    description:
      "Cancelling can mean losing your phone number. If you want to keep it, arrange the transfer first \u2014 see Keep My Number. Don\u2019t cancel before it\u2019s sorted.",
  },
  {
    id: "equipment-and-extras",
    icon: Quote,
    title: "Equipment & extras",
    description:
      "Your contract explains whether to return any equipment, and what happens to add-ons or email. We\u2019ll tell you what applies.",
  },
] as const;

const CANCELLATION_PROCESS_STEPS: readonly CancellationStepItem[] = [
  {
    stepBadge: "Step 1",
    badgeClassName: "bg-[#EAF2FB] text-[#0A3A66]",
    title: "You request it",
    description:
      "You tell us you\u2019d like to cancel. That\u2019s a request \u2014 it starts the process, but your service hasn\u2019t ended yet.",
  },
  {
    stepBadge: "Step 2",
    badgeClassName: "bg-[#FEF7E0] text-[#B06000]",
    title: "We confirm the details",
    description:
      "We check your contract and confirm your notice, end date and any charges. We\u2019ll verify it\u2019s really you before acting.",
  },
  {
    stepBadge: "Step 3",
    badgeClassName: "bg-[#E6F4EA] text-[#137333]",
    title: "Cancellation completes",
    description:
      "Your service ends on the confirmed date. Until then, nothing has stopped \u2014 a request on its own isn\u2019t a completed cancellation.",
  },
] as const;

const CANCELLATION_FAQ_ITEMS: readonly CancellationFaqItem[] = [
  {
    id: "if-im-switching-provider-do-i-cancel-with-you-first",
    question: "If I'm switching provider, do I cancel with you first?",
    answer:
      "Usually not. Your new provider normally arranges the switch, so you keep your number and avoid a gap or double-charging. Cancelling yourself first can cause problems \u2014 if you\u2019re switching, start with your new provider.",
  },
  {
    id: "does-sending-a-request-cancel-my-service-straight-away",
    question: "Does sending a request cancel my service straight away?",
    answer:
      "No. Sending a request starts the process \u2014 we verify your account and confirm notice, dates and any charges from your contract before cancellation completes.",
  },
  {
    id: "will-i-be-charged-to-leave",
    question: "Will I be charged to leave?",
    answer:
      "Whether any charges or early-exit fees apply depends on your contract terms, minimum term and notice period \u2014 we confirm the exact details from your contract rather than guessing here.",
  },
  {
    id: "can-i-keep-my-phone-number",
    question: "Can I keep my phone number?",
    answer:
      "If you want to keep your number when switching, arrange the number transfer with your new provider first rather than cancelling your line on its own.",
  },
  {
    id: "i-rely-on-my-line-for-a-care-alarm-what-should-i-do",
    question: "I rely on my line for a care alarm \u2014 what should I do?",
    answer:
      "Do not cancel a line that a care alarm, telecare or medical equipment depends on until it is safe. Tell us so we can arrange a safety review and help keep cover in place.",
  },
  {
    id: "what-happens-to-my-equipment-and-email",
    question: "What happens to my equipment and email?",
    answer:
      "Your contract sets out any equipment return requirements and what happens to add-ons or email. We will confirm what applies to your account.",
  },
] as const;

const CANCELLATION_RELATED_PAGES: readonly CancellationRelatedPageItem[] = [
  { title: "Request cancellation", href: "#request-cancellation" },
  { title: "Keep My Number", href: "/keep-my-number" },
  { title: "Moving Home", href: "/moving-home" },
  { title: "Switch to Zoiko", href: "/switch-to-zoiko" },
  { title: "Terms & Conditions", href: "/terms-and-conditions" },
  { title: "Contact Support", href: "/contact-us" },
] as const;

export default function CancellationAndEndOfContractSections() {
  const [intention, setIntention] = useState<"cancel" | "switching">("cancel");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [requestMessage, setRequestMessage] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "if-im-switching-provider-do-i-cancel-with-you-first",
  );

  const handleRequestSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!consent) {
      setRequestMessage(
        "Please tick the confirmation box to agree to be contacted about this request.",
      );
      return;
    }

    const modeLabel =
      intention === "switching"
        ? "Moving to another provider"
        : "Cancel and leave";

    setRequestMessage(
      `Request prepared (${modeLabel})${name.trim() ? ` for ${name.trim()}` : ""}. This is a request, not a completed cancellation \u2014 we\u2019ll verify your details and confirm your contract terms.`,
    );
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Cancellation and end of contract sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#switching-vs-cancelling"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Switching vs cancelling
            </Link>
            <Link
              href="#before-you-cancel"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Before you cancel
            </Link>
            <Link
              href="#the-process"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              The process
            </Link>
            <Link
              href="#safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety
            </Link>
            <Link
              href="#request-cancellation"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Request cancellation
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
        id="switching-vs-cancelling"
        aria-label="Moving to another provider? You usually don't cancel here"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-gray-200/90 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Moving to another provider? You usually don&apos;t cancel here
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                If you&apos;re switching to another broadband provider, your{" "}
                <strong className="font-bold text-[#0E2F52]">new</strong>{" "}
                provider normally arranges the switch for you &mdash; you
                don&apos;t need to cancel with us first. Cancelling yourself
                before a switch can mean losing your phone number, a gap in
                service, or being charged by both providers. If you&apos;re
                switching, start with your new provider and let the switch do
                the work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="What are you trying to do?"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHICH APPLIES?
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What are you trying to do?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              This points you the right way &mdash; it doesn&apos;t cancel
              anything.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHICH_APPLIES_CARDS.map((card) => {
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
        id="before-you-cancel"
        aria-label="Worth checking first"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                BEFORE YOU CANCEL
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Worth checking first
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A few things that can affect your decision. The exact detail is in
              your contract &mdash; we confirm it, we don&apos;t state figures
              here.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {WORTH_CHECKING_CARDS.map((card) => {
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

                    <h3 className="font-extrabold text-sm text-[#0E2F52] mb-2 leading-snug">
                      {card.title}
                    </h3>

                    <p className="text-xs text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5 shadow-2xs">
            <div className="w-8 h-8 rounded-lg bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Clock className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Cooling-off &amp; your rights
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                If you recently ordered, you may have cooling-off rights. Any
                rights, notice and charges that apply to you are set out in your
                contract and the full terms &mdash; we confirm them rather than
                guess.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="the-process"
        aria-label="Requesting isn't the same as cancelled"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                THE PROCESS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Requesting isn&apos;t the same as cancelled
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              An important distinction, so there are no surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CANCELLATION_PROCESS_STEPS.map((step) => (
              <div
                key={step.stepBadge}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold mb-5 ${step.badgeClassName}`}
                  >
                    {step.stepBadge}
                  </span>

                  <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                    {step.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-[11px] text-gray-400 mt-6 leading-relaxed">
            We won&apos;t show a cancellation as &ldquo;done&rdquo; from a
            request alone, and we won&apos;t state your dates or charges here
            &mdash; they come from your contract, confirmed with you.
          </p>
        </div>
      </section>

      <section
        id="safety"
        aria-label="If you rely on your line for care or emergencies"
        className="w-full bg-[#F5F8FC] py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7C2D12] leading-snug">
                If you rely on your line for care or emergencies
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7C2D12]/85 leading-relaxed">
                Don&apos;t cancel a line that a care alarm, telecare or medical
                equipment depends on until it&apos;s safe. Tell us so we can
                arrange a safety review and help you keep cover in place.
                Remember a digital phone may not work in a power cut &mdash;
                keep a charged mobile, and for emergencies call 999.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="request-cancellation"
        aria-label="Request to cancel or discuss leaving"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                REQUEST CANCELLATION
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Request to cancel or discuss leaving
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              This sends a request &mdash; it doesn&apos;t end your service.
              We&apos;ll confirm your notice, dates and any charges, and check
              it&apos;s really you. If you&apos;re switching provider, you
              usually don&apos;t need this.
            </p>
          </div>

          <form
            onSubmit={handleRequestSubmit}
            className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4"
          >
            <div>
              <span className="block text-xs font-bold text-[#0E2F52] mb-2">
                What are you looking to do?
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  aria-pressed={intention === "cancel"}
                  onClick={() => setIntention("cancel")}
                  className={`rounded-xl border px-4 py-3 flex items-start gap-3 text-left transition-colors cursor-pointer ${
                    intention === "cancel"
                      ? "border-[#0A3A66] bg-[#F5F8FC]"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded-full mt-0.5 shrink-0 flex items-center justify-center border ${
                      intention === "cancel"
                        ? "border-[#073763]"
                        : "border-gray-300"
                    }`}
                  >
                    {intention === "cancel" && (
                      <span className="w-2 h-2 rounded-full bg-[#073763]" />
                    )}
                  </span>

                  <span>
                    <span className="block text-xs font-extrabold text-[#0E2F52]">
                      Cancel and leave
                    </span>
                    <span className="block text-[11px] text-gray-500 mt-0.5">
                      Stopping the service entirely
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={intention === "switching"}
                  onClick={() => setIntention("switching")}
                  className={`rounded-xl border px-4 py-3 flex items-start gap-3 text-left transition-colors cursor-pointer ${
                    intention === "switching"
                      ? "border-[#0A3A66] bg-[#F5F8FC]"
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-4 h-4 rounded-full mt-0.5 shrink-0 flex items-center justify-center border ${
                      intention === "switching"
                        ? "border-[#073763]"
                        : "border-gray-300"
                    }`}
                  >
                    {intention === "switching" && (
                      <span className="w-2 h-2 rounded-full bg-[#073763]" />
                    )}
                  </span>

                  <span>
                    <span className="block text-xs font-extrabold text-[#0E2F52]">
                      I&apos;m moving to another provider
                    </span>
                    <span className="block text-[11px] text-gray-500 mt-0.5">
                      Switching away
                    </span>
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="cancel-name-input-16"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Your name
                </label>
                <input
                  id="cancel-name-input-16"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="cancel-email-input-16"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Email
                </label>
                <input
                  id="cancel-email-input-16"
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
                  htmlFor="cancel-phone-input-16"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Phone{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="cancel-phone-input-16"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>

              <div>
                <label
                  htmlFor="cancel-order-input-16"
                  className="block text-xs font-bold text-[#0E2F52] mb-1.5"
                >
                  Account / order number{" "}
                  <span className="font-normal text-gray-400">(optional)</span>
                </label>
                <input
                  id="cancel-order-input-16"
                  type="text"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-[#0E2F52] placeholder:text-gray-400 focus:outline-none focus:border-[#0A3A66]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="cancel-notes-textarea-16"
                className="block text-xs font-bold text-[#0E2F52] mb-1.5"
              >
                Anything we should know?{" "}
                <span className="font-normal text-gray-400">
                  (including any care dependency)
                </span>
              </label>
              <textarea
                id="cancel-notes-textarea-16"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us your situation, whether you want to keep your number, and any care dependency (don't include passwords or card details)."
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
                  I agree to be contacted about this request
                </strong>{" "}
                We&apos;ll use your details to handle your request and verify
                it&apos;s you, in line with our Privacy Notice. This box is not
                pre-ticked.
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer group"
              >
                <span>Send my request</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </button>

              <span className="text-[11px] text-gray-400">
                A request, not a completed cancellation. We&apos;ll confirm
                everything with you.
              </span>
            </div>

            {requestMessage && (
              <div
                role="status"
                className="rounded-xl bg-[#F5F8FC] border border-gray-200/90 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                {requestMessage}
              </div>
            )}
          </form>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Cancelling, answered"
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
              Cancelling, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Not sure what to do?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    If you&apos;re switching or moving, you probably don&apos;t
                    cancel here. If you&apos;re leaving entirely, send a request
                    and we&apos;ll confirm the detail.
                  </p>

                  <Link
                    href="#request-cancellation"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Request cancellation</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/16.png"
                  alt="Signing a contract with a glowing checkmark verification badge"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {CANCELLATION_FAQ_ITEMS.map((item) => {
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
            {CANCELLATION_RELATED_PAGES.map((page) => (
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
        aria-label="Decide with the full picture"
        className="w-full bg-[#F5F8FC] pt-10 pb-20 px-4 sm:px-6 lg:px-8"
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
                  LEAVING, OR JUST CHECKING?
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Decide with the full
                <br />
                picture
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                If you&apos;re switching or moving, you usually don&apos;t
                cancel here. If you&apos;re leaving entirely, request it and
                we&apos;ll confirm your notice, dates and any charges &mdash; a
                request isn&apos;t a completed cancellation, and we&apos;ll
                protect any line you rely on for care.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#request-cancellation"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Request cancellation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#switching-vs-cancelling"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Switching vs cancelling</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                A request only &mdash; not a completed cancellation, with no
                dates or charges stated here. Not an emergency service: call
                999.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
