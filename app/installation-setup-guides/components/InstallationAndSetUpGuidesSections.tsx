"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUp,
  Calendar,
  Clock,
  Home,
  Info,
  Mail,
  PhoneCall,
  Plus,
  Router,
  UserRound,
  Wrench,
  X,
} from "lucide-react";

type CareLineChoice = "no-none" | "yes-or-unsure";

interface SetupKindItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly linkLabel?: string;
  readonly href?: string;
}

interface SetupPathItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface VerifyStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

interface SupportCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly linkLabel?: string;
  readonly href?: string;
}

interface SetupFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface SetupRelatedGuideItem {
  readonly title: string;
  readonly href: string;
}

const SETUP_KIND_ITEMS: readonly SetupKindItem[] = [
  {
    id: "home-or-business",
    icon: Home,
    title: "Home or business",
    description:
      "Home setups are usually simpler; business setups may involve extensions, equipment or multiple sites. Pick the one that fits.",
  },
  {
    id: "new-migrating-or-installed",
    icon: ArrowUp,
    title: "New, migrating or installed",
    description:
      "Setting up for the first time, moving from a traditional line, or already installed and checking it works \u2014 the next steps differ.",
  },
  {
    id: "already-have-an-order",
    icon: Clock,
    title: "Already have an order?",
    description:
      "Check your installation status in your account \u2014 we won\u2019t look up order details from this page.",
    linkLabel: "Sign in to check status",
    href: "/manage-my-account#sign-in",
  },
] as const;

const SETUP_PATH_ITEMS: readonly SetupPathItem[] = [
  {
    id: "self-install",
    icon: Router,
    title: "Self\u2013install",
    description:
      "Where supported (often part fibre / SOGEA), you connect the supplied kit yourself using the guide for your model \u2014 the quickest route.",
  },
  {
    id: "engineer-visit",
    icon: UserRound,
    title: "Engineer visit",
    description:
      "Full fibre to a new property often needs an engineer to bring the connection in and fit an ONT. Attendance and date are confirmed in your order, not assumed.",
  },
  {
    id: "existing-ont",
    icon: PhoneCall,
    title: "Existing ONT",
    description:
      "If fibre already terminates at an ONT, setup may just be connecting your router \u2014 only if self-install is explicitly authorised. Don\u2019t touch the fibre.",
  },
  {
    id: "not-sure-yet",
    icon: Info,
    title: "Not sure yet?",
    description:
      "Your order confirms your path. Check your account or ask us \u2014 don\u2019t guess, and don\u2019t start rewiring.",
  },
] as const;

const VERIFY_STEPS: readonly VerifyStepItem[] = [
  {
    stepNumber: "1",
    title: "Check activation status",
    description:
      "Use your confirmed order or account for the real status \u2014 pending, active or needs attention.",
  },
  {
    stepNumber: "2",
    title: "Make an ordinary call",
    description:
      "Call a normal, non-emergency number to check outgoing calls. Never call 999 to test.",
  },
  {
    stepNumber: "3",
    title: "Check incoming & number",
    description:
      "Have someone call you to confirm incoming calls, and that your number and voicemail behave as expected.",
  },
  {
    stepNumber: "4",
    title: "Check essential devices",
    description:
      "If any care or alarm device uses the line, don\u2019t assume a dial tone means it works \u2014 have it checked by the supplier.",
  },
] as const;

const TROUBLESHOOTING_CARDS: readonly SupportCardItem[] = [
  {
    id: "no-dial-tone-audio-issues",
    icon: Wrench,
    title: "No dial tone / audio issues",
    description:
      "Use the step-by-step guide \u2014 it screens for safety first and never suggests a 999 test call.",
    linkLabel: "Help & Troubleshooting",
    href: "/help-centre-faqs",
  },
  {
    id: "missed-visit-or-delay",
    icon: Calendar,
    title: "Missed visit or delay",
    description:
      "If an appointment was missed or setup is incomplete, don\u2019t cancel your existing service \u2014 contact support to reschedule or recover.",
  },
  {
    id: "damaged-or-missing-kit",
    icon: Router,
    title: "Damaged or missing kit",
    description:
      "If equipment is damaged or didn\u2019t arrive, tell us \u2014 don\u2019t improvise with other hardware or rewire anything.",
  },
] as const;

const ASSISTED_SUPPORT_CARDS: readonly SupportCardItem[] = [
  {
    id: "assisted-setup",
    icon: UserRound,
    title: "Assisted setup",
    description:
      "We can guide you through setup, or arrange support \u2014 especially if you have a care or safety dependency.",
  },
  {
    id: "help-without-your-phone",
    icon: Mail,
    title: "Help without your phone",
    description:
      "Reach us by email or the online help centre, or from a mobile \u2014 so you\u2019re not stuck on a line that isn\u2019t working.",
  },
  {
    id: "accessibility-and-carers",
    icon: Info,
    title: "Accessibility & carers",
    description:
      "Need another format, or support for a carer or family member? Ask \u2014 accessible help is available.",
  },
] as const;

const SETUP_FAQ_ITEMS: readonly SetupFaqItem[] = [
  {
    id: "how-do-i-set-up-my-digital-phone",
    question: "How do I set up my digital phone?",
    answer:
      "Check your broadband is on, then connect your phone to the router or adapter using the guide supplied for your equipment \u2014 not the old telephone wall socket. When it\u2019s active, test with an ordinary (non-999) call.",
  },
  {
    id: "do-i-need-an-engineer",
    question: "Do I need an engineer?",
    answer:
      "That depends on your order, address and existing equipment. Some setups use self-install where supported, while new fibre or ONT installations may require an engineer visit confirmed on your order.",
  },
  {
    id: "how-do-i-know-its-activated",
    question: "How do I know it\u2019s activated?",
    answer:
      "Check your confirmed order or account status rather than relying on a dial tone alone, and verify with an ordinary outgoing and incoming call.",
  },
  {
    id: "how-do-i-test-my-phone",
    question: "How do I test my phone?",
    answer:
      "Make an ordinary, non-emergency call and have someone call your number to check incoming calls and voicemail. Never call 999 to test a line.",
  },
  {
    id: "what-if-i-use-a-care-alarm-or-telecare",
    question: "What if I use a care alarm or telecare?",
    answer:
      "Do not set up or disconnect anything until it has been checked \u2014 get an assisted review first and speak with both your provider and your device supplier.",
  },
  {
    id: "what-if-my-appointment-is-missed-or-kit-is-damaged",
    question: "What if my appointment is missed or kit is damaged?",
    answer:
      "Do not cancel an existing service or improvise with unapproved hardware or rewiring. Contact support so we can reschedule or arrange a replacement.",
  },
] as const;

const SETUP_RELATED_GUIDES: readonly SetupRelatedGuideItem[] = [
  {
    title: "How Digital Voice Works",
    href: "/how-digital-voice-works",
  },
  {
    title: "Moving to Digital Voice",
    href: "/moving-to-digital-voice",
  },
  { title: "Help & Troubleshooting", href: "/help-centre-faqs" },
  { title: "Keep Your Phone Number", href: "/keep-your-phone-number" },
  { title: "Emergency Calling Guide", href: "/emergency-calling-guidance" },
  { title: "Service Status", href: "/report-a-fault" },
] as const;

export default function InstallationAndSetUpGuidesSections() {
  const [careLineChoice, setCareLineChoice] = useState<CareLineChoice | null>(
    null,
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "how-do-i-set-up-my-digital-phone",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Installation and set-up guide sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-10 lg:gap-14 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#safety-first"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Safety first
            </Link>
            <Link
              href="#your-setup"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Your setup
            </Link>
            <Link
              href="#setup-steps"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Prepare
            </Link>
            <Link
              href="#install-method"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Install method
            </Link>
            <Link
              href="#verify"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Verify
            </Link>
            <Link
              href="#installation-help"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Get help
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
        id="safety-first"
        aria-label="Read this before you set anything up"
        className="w-full bg-white pt-10 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
              <AlertTriangle className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#7C2D12] leading-snug">
                Read this before you set anything up
              </h2>

              <p className="text-xs sm:text-[13px] text-[#7C2D12]/85 leading-relaxed">
                Digital voice needs power and broadband, so it may not work in a
                power cut &mdash; including for 999. Keep a working backup such
                as a charged mobile, and never call 999 to test. If anyone
                relies on the line for a{" "}
                <strong className="font-bold text-[#7C2D12]">
                  care alarm, telecare, medical alert, lift or payment device
                </strong>
                , don&apos;t set up or disconnect anything until it&apos;s
                checked &mdash; get an{" "}
                <Link
                  href="#installation-help"
                  className="underline font-bold text-[#7C2D12]"
                >
                  assisted review
                </Link>{" "}
                first and tell both your provider and the device supplier.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="your-setup"
        aria-label="What kind of setup is this?"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                YOUR SETUP
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What kind of setup is this?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The steps differ by place and stage. This is to point you the
              right way &mdash; it doesn&apos;t look up your account.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SETUP_KIND_ITEMS.map((item) => {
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

                  {item.linkLabel && item.href && (
                    <div className="pt-3">
                      <Link
                        href={item.href}
                        className="text-xs font-bold text-[#0A3A66] hover:underline"
                      >
                        {item.linkLabel}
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
        id="setup-steps"
        aria-label="Get ready, safely"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                PREPARE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Get ready, safely
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              First a quick safety check &mdash; then your preparation
              checklist. If anything critical relies on the line, we&apos;ll
              hold the steps and route you to help.
            </p>
          </div>

          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-2xs">
            <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] mb-1 leading-snug">
              Does anyone rely on this line for care or safety?
            </h3>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">
              For example a care alarm, telecare, medical alert, lift line or a
              payment device.
            </p>

            <div
              role="radiogroup"
              aria-label="Care or safety dependency on line"
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              <button
                type="button"
                role="radio"
                aria-checked={careLineChoice === "no-none"}
                onClick={() => setCareLineChoice("no-none")}
                className={`rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer border ${
                  careLineChoice === "no-none"
                    ? "bg-[#EEF5FC] border-[#0A3A66]"
                    : "bg-white border-gray-200/90 hover:border-gray-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center border ${
                    careLineChoice === "no-none"
                      ? "border-[#073763] bg-[#073763]"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {careLineChoice === "no-none" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </span>

                <span className="text-xs sm:text-sm font-bold text-[#0E2F52] leading-snug">
                  No &mdash; none of these
                </span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={careLineChoice === "yes-or-unsure"}
                onClick={() => setCareLineChoice("yes-or-unsure")}
                className={`rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer border ${
                  careLineChoice === "yes-or-unsure"
                    ? "bg-[#EEF5FC] border-[#0A3A66]"
                    : "bg-white border-gray-200/90 hover:border-gray-300"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 rounded-full shrink-0 flex items-center justify-center border ${
                    careLineChoice === "yes-or-unsure"
                      ? "border-[#073763] bg-[#073763]"
                      : "border-gray-300 bg-white"
                  }`}
                >
                  {careLineChoice === "yes-or-unsure" && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                  )}
                </span>

                <span className="text-xs sm:text-sm font-bold text-[#0E2F52] leading-snug">
                  Yes, or I&apos;m not sure
                </span>
              </button>
            </div>

            {careLineChoice === "yes-or-unsure" && (
              <div className="mt-4 rounded-xl bg-[#FDF5F3] border border-[#F5D3CA] px-4 py-3 text-xs text-[#7C2D12] leading-relaxed">
                Hold self-setup or disconnecting existing equipment until
                checked. Use assisted support below and speak with both your
                provider and your device supplier.
              </div>
            )}

            {careLineChoice === "no-none" && (
              <div className="mt-4 rounded-xl bg-[#F5F8FC] border border-gray-200/80 px-4 py-3 text-xs text-gray-600 leading-relaxed">
                No care or safety line dependency selected. Review your setup
                path and the equipment guide supplied with your kit before
                connecting devices.
              </div>
            )}
          </div>
        </div>
      </section>

      <section
        id="install-method"
        aria-label="Find your setup path"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SETUP PATHS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Find your setup path
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Which applies depends on your order and address. We won&apos;t
              promise an engineer where one isn&apos;t confirmed, or
              self-install where it isn&apos;t supported &mdash; your order
              confirms it.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {SETUP_PATH_ITEMS.map((item) => {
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

          <div className="bg-[#EEF5FC] border border-[#DCE8F5] rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Follow the guide for your equipment
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We won&apos;t show steps for a specific router model here,
                because labels and ports vary. Use the instructions supplied for
                your kit &mdash; connect to the router or adapter, not the old
                telephone wall socket, and don&apos;t rewire or factory reset.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="verify"
        aria-label="Check it's working — the right way"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                VERIFY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Check it&apos;s working &mdash; the right way
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Once it&apos;s set up, verify safely. A dial tone alone isn&apos;t
              proof, and a tick box isn&apos;t confirmation.
            </p>
          </div>

          <div className="space-y-4 mb-6">
            {VERIFY_STEPS.map((step) => (
              <div key={step.stepNumber} className="space-y-0.5">
                <span className="block text-[11px] font-semibold text-gray-400">
                  {step.stepNumber}
                </span>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  {step.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#EEF5FC] border border-[#DCE8F5] rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-white text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4 h-4 stroke-[2.2]" />
            </div>
            <div className="space-y-0.5">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                Handover: confirmed vs self-checked
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Checks you tick here are your own report. Live activation is
                confirmed by our systems, not by a tick &mdash; your account or
                order shows the authoritative status.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-label="Troubleshooting & recovery"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                IF SOMETHING&apos;S WRONG
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Troubleshooting &amp; recovery
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              No dial tone, one-way audio or calls not reaching you? Use the
              safe, step-by-step guide. If a visit was missed or kit arrived
              damaged, we&apos;ll help recover it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TROUBLESHOOTING_CARDS.map((card) => {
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
                    <div className="pt-4">
                      <Link
                        href={card.href}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A3A66] hover:text-[#0E2F52] group"
                      >
                        <span>{card.linkLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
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
        id="installation-help"
        aria-label="Assisted & accessible support"
        className="w-full bg-[#F5F8FC] py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                GET HELP
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Assisted &amp; accessible support
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Prefer help setting up, or rely on your line for care? Use a route
              that doesn&apos;t need the affected phone.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ASSISTED_SUPPORT_CARDS.map((card) => {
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
        aria-label="Installation & set-up, answered"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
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
              Installation &amp; set-up, answered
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
                    Read the safety panel, run the preparation checklist, then
                    follow the guide for your equipment. If you rely on your
                    line for care or emergencies, get assisted help first.
                  </p>

                  <Link
                    href="#setup-steps"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Find my setup steps</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/hadera/8.png"
                  alt="Network configuration workspace showing laptop and connected devices"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {SETUP_FAQ_ITEMS.map((item) => {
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
        aria-label="Related guides"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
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
              Related guides
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SETUP_RELATED_GUIDES.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {guide.title}
                </span>

                <ArrowRight className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-label="Set up digital voice, safely"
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
                  SETTING UP?
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Set up digital voice,
                <br />
                safely
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Start with the safety points, prepare with the checklist, and
                follow the guide for your equipment. Verify with an ordinary
                call &mdash; never 999 &mdash; and get assisted help if you rely
                on your line for care.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#setup-steps"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Find my setup steps</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#installation-help"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Get installation help</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Self-help guidance only &mdash; it doesn&apos;t confirm live
                activation or close a support case.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
