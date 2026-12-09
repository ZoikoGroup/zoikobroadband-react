"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  CreditCard,
  Info,
  ListChecks,
  MapPin,
  MessageSquare,
  PhoneCall,
  Plus,
  ShieldCheck,
  Tag,
  X,
} from "lucide-react";

interface PortingRoleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface EligibilityFactorCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface TransferStepOption {
  readonly value: string;
  readonly label: string;
  readonly hint?: string;
}

interface TransferWizardStepConfig {
  readonly id: string;
  readonly heading: string;
  readonly subheading: string;
  readonly options: readonly TransferStepOption[];
}

interface CostContinuityCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface KeepNumberFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface KeepNumberRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const PORTING_ROLE_CARDS: readonly PortingRoleCardItem[] = [
  {
    id: "donor-provider",
    icon: ArrowRight,
    title: "Donor (losing) provider",
    description:
      "The provider you\u2019re leaving. They release the number once the transfer is validated. Keep your account with them active until then.",
  },
  {
    id: "recipient-provider",
    icon: ArrowLeft,
    title: "Recipient (gaining) provider",
    description:
      "The provider you\u2019re moving to \u2014 Zoiko. We request the transfer, agree a date and carry it out once it\u2019s confirmed.",
  },
  {
    id: "confirmation-stages",
    icon: Clock,
    title: "Confirmation stages",
    description:
      "A transfer is requested, validated with the old provider, scheduled, carried out and tested. Nothing happens to your number without those checks.",
  },
] as const;

const ELIGIBILITY_FACTOR_CARDS: readonly EligibilityFactorCardItem[] = [
  {
    id: "geography",
    icon: MapPin,
    title: "Geography",
    description:
      "Where the number is from and where the service will be can affect whether it can transfer.",
  },
  {
    id: "current-provider",
    icon: Tag,
    title: "Current provider",
    description:
      "Transfers depend on the losing provider\u2019s processes and the status of your account with them.",
  },
  {
    id: "account-status",
    icon: Calendar,
    title: "Account status",
    description:
      "The account must be in order and the request made by someone authorised to do so.",
  },
  {
    id: "number-type",
    icon: ListChecks,
    title: "Number type",
    description:
      "Single numbers, several numbers or a range (DDI block) are handled differently \u2014 ranges often need specialist review.",
  },
] as const;

const TRANSFER_WIZARD_STEPS: readonly TransferWizardStepConfig[] = [
  {
    id: "what-hoping-to-keep",
    heading: "What are you hoping to keep?",
    subheading:
      "Pick the closest. Ranges and several numbers are handled differently.",
    options: [
      { value: "single", label: "A single number" },
      { value: "several", label: "Several numbers" },
      {
        value: "range-ddi",
        label: "A range or block (DDI)",
        hint: "Usually needs specialist review",
      },
      { value: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "what-situation-applies",
    heading: "What best describes your situation?",
    subheading:
      "This helps our team understand the transfer path you are exploring.",
    options: [
      { value: "switching-to-zoiko", label: "Switching provider to Zoiko" },
      { value: "moving-address", label: "Moving home or changing address" },
      { value: "upgrading-line", label: "Upgrading or changing my line setup" },
      { value: "not-sure", label: "Not sure yet" },
    ],
  },
  {
    id: "current-line-status",
    heading: "Is your current service still active?",
    subheading:
      "Cancelling early can put a number at risk before porting completes.",
    options: [
      { value: "active", label: "Yes, it is currently active" },
      { value: "notice-given", label: "Notice has been given, still active" },
      { value: "already-stopped", label: "Already stopped or cancelled" },
      { value: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "care-or-alarm-dependency",
    heading: "Does anything depend on this line for care or emergencies?",
    subheading:
      "Tell us if a care alarm, telecare or medical device is connected.",
    options: [
      { value: "no", label: "No care alarm or medical device on this line" },
      {
        value: "yes-care-alarm",
        label: "Yes \u2014 care alarm, telecare or medical equipment",
      },
      { value: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "broadband-bundle-dependency",
    heading: "Is broadband or another service tied to this line?",
    subheading:
      "We check how a transfer interacts with bundles and linked services.",
    options: [
      { value: "yes-bundle", label: "Yes, linked to broadband or a bundle" },
      { value: "standalone", label: "No, standalone phone number" },
      { value: "not-sure", label: "Not sure" },
    ],
  },
  {
    id: "preferred-next-step",
    heading: "How would you like to proceed once reviewed?",
    subheading:
      "Still non-binding \u2014 no number is transferred from this page.",
    options: [
      {
        value: "specialist-check",
        label: "Have the team review my transfer path",
      },
      { value: "switch-journey", label: "Explore switching to Zoiko first" },
      { value: "just-checking", label: "Just checking for now" },
    ],
  },
] as const;

const COST_CONTINUITY_CARDS: readonly CostContinuityCardItem[] = [
  {
    id: "any-charges",
    icon: CreditCard,
    title: "Any charges",
    description:
      "We don\u2019t add a charge just to transfer a number in. Any costs for your chosen service or your old provider\u2019s contract are confirmed separately \u2014 your current provider can confirm their own charges.",
  },
  {
    id: "broadband-and-your-line",
    icon: MessageSquare,
    title: "Broadband & your line",
    description:
      "If your phone shares a line or service with your broadband, we check how a transfer affects both \u2014 so you don\u2019t lose one while sorting out the other.",
  },
  {
    id: "staying-reachable",
    icon: ShieldCheck,
    title: "Staying reachable",
    description:
      "Around the transfer we check calls reach you \u2014 an inbound test and, where needed, a safe rollback plan. Keep your current service active until it\u2019s confirmed.",
  },
] as const;

const KEEP_NUMBER_FAQ_ITEMS: readonly KeepNumberFaqItem[] = [
  {
    id: "can-i-keep-my-number-when-i-switch-to-zoiko",
    question: "Can I keep my number when I switch to Zoiko?",
    answer:
      "Often, yes \u2014 but it\u2019s always subject to verification. It depends on your number, your current provider and your account. Check your transfer path and our team will confirm what\u2019s possible.",
  },
  {
    id: "should-i-cancel-my-old-provider-first",
    question: "Should I cancel my old provider first?",
    answer:
      "No \u2014 keep your existing service active until the transfer is confirmed. Cancelling early can risk losing your number or disrupting linked services.",
  },
  {
    id: "how-long-does-a-transfer-take",
    question: "How long does a transfer take?",
    answer:
      "Timings depend on validation with your current provider, scheduling, testing and any specialist checks. We agree and confirm the transfer date once checks are complete.",
  },
  {
    id: "can-i-move-several-numbers-or-a-ddi-range",
    question: "Can I move several numbers or a DDI range?",
    answer:
      "Single numbers, multiple numbers and DDI number ranges are handled differently, and ranges often need specialist review before a transfer date is confirmed.",
  },
  {
    id: "is-there-a-charge-to-keep-my-number",
    question: "Is there a charge to keep my number?",
    answer:
      "We do not add a charge solely to transfer a number in, though any service charges or terms with your current provider are confirmed separately.",
  },
  {
    id: "what-if-im-moving-address",
    question: "What if I'm moving address?",
    answer:
      "Whether you can keep your number when moving address depends on the number type, geography and line setup. We review your path and confirm what applies.",
  },
  {
    id: "will-my-999-calls-still-work",
    question: "Will my 999 calls still work?",
    answer:
      "On a digital line, your registered emergency address must be accurate and calls depend on power and working broadband \u2014 keep a charged mobile handy and call 999 or 112 in an emergency.",
  },
] as const;

const KEEP_NUMBER_RELATED_PAGES: readonly KeepNumberRelatedPageItem[] = [
  { title: "Business VoIP", href: "/business-voip" },
  { title: "Cloud Phone Solutions", href: "/business-cloud-phone-solutions" },
  { title: "Call Features & Add-ons", href: "/business-calling-features" },
  { title: "Switch to Zoiko", href: "/switch-to-zoiko" },
  { title: "Moving Home", href: "/moving-home" },
  { title: "Emergency Calling Guide", href: "/emergency-calling-guidance" },
] as const;

export default function KeepMyNumberSections() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "can-i-keep-my-number-when-i-switch-to-zoiko",
  );

  const activeStep = TRANSFER_WIZARD_STEPS[currentStepIndex];
  const selectedOptionValue = answers[activeStep.id] ?? "";
  const progressPercent = Math.round(
    ((currentStepIndex + 1) / TRANSFER_WIZARD_STEPS.length) * 100,
  );

  const handleSelectOption = (value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [activeStep.id]: value,
    }));
    setInquirySubmitted(false);
  };

  const handleContinue = () => {
    if (currentStepIndex < TRANSFER_WIZARD_STEPS.length - 1) {
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      setInquirySubmitted(true);
    }
  };

  const handleBack = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex((prev) => prev - 1);
      setInquirySubmitted(false);
    }
  };

  const handleStartOver = () => {
    setCurrentStepIndex(0);
    setAnswers({});
    setInquirySubmitted(false);
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Keep my number sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-8 lg:gap-11 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#dont-cancel-early"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Don&apos;t cancel early
            </Link>
            <Link
              href="#how-porting-works"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              How porting works
            </Link>
            <Link
              href="#eligibility"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Eligibility
            </Link>
            <Link
              href="#emergency-calls"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Emergency calls
            </Link>
            <Link
              href="#check-transfer-path"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Check my path
            </Link>
            <Link
              href="#costs-and-continuity"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Timing
            </Link>
            <Link
              href="#costs-and-continuity"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Costs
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
        id="dont-cancel-early"
        aria-label="Don't cancel your current phone service early"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FFFDF5] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Don&apos;t cancel your current phone service early
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Cancelling before a transfer is confirmed can lose your number
                for good. Keep your existing service active until we confirm the
                transfer plan &mdash; and check whether anything else (like a
                broadband bundle, calls package or linked services) depends on
                that line before you change anything.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-porting-works"
        aria-label="Transferring a number, in plain English"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW PORTING WORKS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Transferring a number, in plain English
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              &ldquo;Porting&rdquo; means moving a phone number from one
              provider to another so you can keep it. Two providers are
              involved, and each has a role.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PORTING_ROLE_CARDS.map((card) => {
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
        id="eligibility"
        aria-label="What affects whether a number can move"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                ELIGIBILITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What affects whether a number can
              <br />
              move
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Keeping a number is common, but always{" "}
              <strong className="font-bold text-[#0E2F52]">
                subject to verification
              </strong>
              . We can&apos;t confirm eligibility from this page &mdash; these
              are the things we check.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            {ELIGIBILITY_FACTOR_CARDS.map((card) => {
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
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Every result is provisional
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We don&apos;t do a real-time check with your old provider here,
                and we won&apos;t show account details. Any guidance on this
                page is &ldquo;subject to verification&rdquo; until our team
                confirms it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="emergency-calls"
        aria-label="Emergency calls (999 / 112) after a transfer"
        className="w-full bg-white py-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#F5F8FC] border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Emergency calls (999 / 112) after a transfer
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                On a digital line, the address registered for emergency services
                must be correct, and calls need power and working broadband
                &mdash; so they may not be possible during an outage. Keep an
                alternative such as a charged mobile, and make sure your
                registered location is up to date. If anyone at the premises
                relies on the phone line, tell us so we can plan around it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="check-transfer-path"
        aria-label="Answer a few questions about your number"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                CHECK MY TRANSFER PATH
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Answer a few questions about your
              <br />
              number
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A short, non-binding inquiry so we can plan the right transfer
              path. We don&apos;t ask for your phone number here, nothing is
              transferred, and you can go back and edit any answer.
            </p>
          </div>

          <div className="max-w-2xl mx-auto bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between gap-4 mb-6">
              <span className="text-xs font-semibold text-gray-500">
                Step {currentStepIndex + 1} of {TRANSFER_WIZARD_STEPS.length}
              </span>

              <div
                aria-hidden="true"
                className="w-32 sm:w-44 h-1.5 rounded-full bg-gray-100 overflow-hidden"
              >
                <div
                  className="h-full bg-[#F5B82E] transition-all duration-200"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="mb-5">
              <h3 className="inline-block rounded-sm bg-[#FFFDF0] ring-1 ring-[#F5D061]/70 px-1.5 py-0.5 text-sm sm:text-base font-extrabold text-[#0E2F52]">
                {activeStep.heading}
              </h3>
              <p className="text-xs text-gray-500 mt-1.5">
                {activeStep.subheading}
              </p>
            </div>

            <div className="space-y-2.5">
              {activeStep.options.map((option) => {
                const isSelected = selectedOptionValue === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectOption(option.value)}
                    className={`w-full rounded-xl border px-4 py-3.5 flex items-start gap-3 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#0A3A66] bg-[#F5F8FC]"
                        : "border-gray-200/90 bg-white hover:border-gray-300"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-full mt-0.5 shrink-0 flex items-center justify-center border ${
                        isSelected ? "border-[#073763]" : "border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-[#073763]" />
                      )}
                    </span>

                    <span className="min-w-0">
                      <span className="block text-xs sm:text-[13px] font-bold text-[#0E2F52]">
                        {option.label}
                      </span>
                      {option.hint && (
                        <span className="block text-[11px] text-gray-400 mt-0.5">
                          {option.hint}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {inquirySubmitted && (
              <div
                role="status"
                className="mt-4 rounded-xl bg-[#F5F8FC] border border-[#0A3A66]/20 px-4 py-3 text-xs text-[#0E2F52] leading-relaxed"
              >
                Non-binding path summary recorded across all{" "}
                {TRANSFER_WIZARD_STEPS.length} questions. No number was
                transferred and no order was placed.
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between gap-4">
              {currentStepIndex === 0 ? (
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="text-xs font-semibold text-gray-500 hover:text-[#0E2F52] transition-colors cursor-pointer"
                >
                  Start over
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleBack}
                  className="text-xs font-semibold text-gray-600 hover:text-[#0E2F52] transition-colors cursor-pointer"
                >
                  Back
                </button>
              )}

              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex items-center justify-center gap-2 bg-[#073763] hover:bg-[#0A3A66] text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-colors cursor-pointer"
              >
                <span>
                  {currentStepIndex < TRANSFER_WIZARD_STEPS.length - 1
                    ? "Continue"
                    : "Finish summary"}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="costs-and-continuity"
        aria-label="Charges, your broadband, and staying reachable"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                COSTS &amp; CONTINUITY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Charges, your broadband, and staying
              <br />
              reachable
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A few practical points that come up when a number moves &mdash;
              set out honestly, with no surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COST_CONTINUITY_CARDS.map((card) => {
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
        id="faqs"
        aria-label="Keeping your number, answered"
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
              Keeping your number, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Not sure where to start?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Tell us about your number and situation and our team will
                    plan a safe transfer. Checking a path is non-binding &mdash;
                    nothing is transferred from this page.
                  </p>

                  <Link
                    href="#check-transfer-path"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Check my transfer path</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/15.png"
                  alt="Smartphone displaying glowing communication icons on a dark surface"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {KEEP_NUMBER_FAQ_ITEMS.map((item) => {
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
            {KEEP_NUMBER_RELATED_PAGES.map((page) => (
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
        id="speak-to-team"
        aria-label="Let's plan how to keep your number"
        className="w-full bg-[#F5F8FC] pt-20 pb-20 px-4 sm:px-6 lg:px-8"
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
                  READY TO PLAN IT?
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Let&apos;s plan how to keep
                <br />
                your number
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Check your transfer path or talk to a specialist. We&apos;ll
                plan around your number, provider and situation &mdash; and
                remember, don&apos;t cancel your old service until the transfer
                is confirmed.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#check-transfer-path"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check my transfer path</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Speak to our team</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                This page is consultative &mdash; no number is transferred and
                no order is placed here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
