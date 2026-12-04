"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
  PhoneCall,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";

interface HowItWorksStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly description: string;
}

interface BundleServiceOption {
  readonly id: string;
  readonly label: string;
}

interface PrivacyCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface QuoteFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface QuoteRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const HOW_IT_WORKS_STEPS: readonly HowItWorksStepItem[] = [
  {
    stepNumber: "1",
    title: "Choose services",
    description:
      "Pick the services you\u2019d like and tell us about your setup.",
  },
  {
    stepNumber: "2",
    title: "Specialist review",
    description:
      "We check what\u2019s available and suitable for you \u2014 including any safety dependencies.",
  },
  {
    stepNumber: "3",
    title: "Quote, if suitable",
    description:
      "If it\u2019s a fit, we prepare a quote with clear pricing, VAT basis and terms \u2014 and any genuine saving. If it isn\u2019t, we\u2019ll say so.",
  },
] as const;

const BUNDLE_SERVICE_OPTIONS: readonly BundleServiceOption[] = [
  { id: "broadband", label: "Broadband" },
  { id: "phone-voice-voip", label: "Phone / voice (VoIP)" },
  { id: "mobile", label: "Mobile" },
  { id: "tv", label: "TV" },
  { id: "security", label: "Security" },
  { id: "multi-site", label: "Multi-site" },
] as const;

const PRIVACY_CARDS: readonly PrivacyCardItem[] = [
  {
    id: "used-to-respond",
    icon: ShieldCheck,
    title: "Used to respond",
    description:
      "We use your details to review your request and reply with a quote or next steps \u2014 in line with our Privacy Notice.",
  },
  {
    id: "no-pre-ticked-opt-in",
    icon: Lock,
    title: "No pre-ticked opt-in",
    description:
      "Marketing is a separate, optional choice \u2014 never pre-selected. You can ask for a quote without opting in.",
  },
  {
    id: "no-obligation",
    icon: ShieldCheck,
    title: "No obligation",
    description:
      "A request isn\u2019t an order. We don\u2019t activate, port or bill anything from this page, and you\u2019re free to decide after the quote.",
  },
] as const;

const QUOTE_FAQ_ITEMS: readonly QuoteFaqItem[] = [
  {
    id: "does-requesting-a-quote-commit-me",
    question: "Does requesting a quote commit me to anything?",
    answer:
      "No. It\u2019s an enquiry only \u2014 no payment and no order. We review your chosen services and prepare a quote if it\u2019s suitable, and you decide after you see it.",
  },
  {
    id: "how-long-does-a-quote-take",
    question: "How long does a quote take?",
    answer:
      "We don\u2019t promise a fixed turnaround time because availability checks, number porting or multi-site details can vary \u2014 a specialist reviews your setup and follows up with clear next steps.",
  },
  {
    id: "what-will-the-quote-include",
    question: "What will the quote include?",
    answer:
      "Where a bundle or setup is suitable, it sets out the relevant options, pricing basis (ex VAT), minimum terms and any genuine saving that applies \u2014 without assumed discounts or single-bill promises unless confirmed.",
  },
  {
    id: "i-use-a-care-alarm-or-critical-line",
    question: "I use a care alarm or critical line \u2014 can you help?",
    answer:
      "Yes. Lifts, alarms, telecare and critical lines are checked carefully during specialist review before any migration or switch is planned.",
  },
  {
    id: "can-i-keep-my-number",
    question: "Can I keep my number?",
    answer:
      "Number retention depends on a porting check for your current provider and line type \u2014 we flag what can be checked during review.",
  },
  {
    id: "what-happens-to-my-details",
    question: "What happens to my details?",
    answer:
      "Your details are used to review your quote enquiry and respond to you, with no pre-ticked marketing opt-ins and no obligation to order.",
  },
] as const;

const QUOTE_RELATED_PAGES: readonly QuoteRelatedPageItem[] = [
  { title: "Start a quote", href: "#quote-request" },
  { title: "Choose Your Services", href: "#quote-request" },
  { title: "See Your Savings", href: "/bundles" },
  { title: "Compare Home Bundles", href: "/compare-home-bundles" },
  { title: "Compare Business Bundles", href: "/compare-business-bundles" },
  { title: "All Bundles", href: "/bundles" },
] as const;

export default function TailoredBundleQuoteSections() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [submittedReference, setSubmittedReference] = useState<string | null>(
    null,
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "does-requesting-a-quote-commit-me",
  );

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleStartOver = () => {
    setSelectedServices([]);
    setStepIndex(0);
    setSubmittedReference(null);
  };

  const handleContinue = () => {
    setStepIndex((prev) => {
      const next = Math.min(prev + 1, 7);
      if (next === 7 && !submittedReference) {
        setSubmittedReference("TBQ-ENQUIRY-REVIEW");
      }
      return next;
    });
  };

  const handleBack = () => {
    setStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const progressPercent = ((stepIndex + 1) / 8) * 100;

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <section
        id="how-it-works"
        aria-label="Choose services, we review, then quote"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW IT WORKS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              Choose services, we review, then quote
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              An honest, no-obligation process. Choosing services doesn&apos;t
              commit you to anything, and no discount or single bill is implied.
            </p>
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-5 left-[18%] right-[18%] h-[1.5px] bg-gray-200/90 z-0"
            />

            {HOW_IT_WORKS_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="relative z-10 flex flex-col items-center text-center px-2"
              >
                <div className="w-10 h-10 rounded-full bg-[#073763] text-white ring-4 ring-[#FEF3C7] font-extrabold text-sm flex items-center justify-center mb-5 shrink-0">
                  {step.stepNumber}
                </div>

                <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-2 leading-snug">
                  {step.title}
                </h3>

                <p className="text-xs text-gray-600 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="quote-request"
        aria-label="Tell us what you need"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                YOUR REQUEST
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              Tell us what you need
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A short, guided request. Nothing is ordered or activated &mdash;
              at the end you&apos;ll get a reference and a specialist will
              follow up. You can go back and edit any answer.
            </p>
          </div>

          <div className="bg-white border border-gray-200/90 rounded-2xl shadow-xs overflow-hidden">
            <div className="px-6 sm:px-8 pt-6 pb-4 flex items-center justify-between gap-4">
              <span className="text-xs font-bold text-[#0E2F52]">
                Step {stepIndex + 1} of 8
              </span>

              <div className="w-44 sm:w-64 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#F5B82E] rounded-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <div className="px-6 sm:px-8 pb-7">
              <div className="border border-[#F5D061] border-l-4 border-l-[#F5B82E] bg-[#FFFDF5] rounded-xl px-4 py-3 mb-6">
                <h3 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug">
                  {stepIndex === 0
                    ? "Which services would you like in your bundle?"
                    : `Review & details (Step ${stepIndex + 1} of 8)`}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {stepIndex === 0
                    ? "Select everything that applies."
                    : "You can go back at any time to adjust your selected services."}
                </p>
              </div>

              {stepIndex === 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {BUNDLE_SERVICE_OPTIONS.map((service) => {
                    const checked = selectedServices.includes(service.id);

                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleService(service.id)}
                        className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer border ${
                          checked
                            ? "bg-[#EEF5FC] border-[#0A3A66]"
                            : "bg-white border-gray-200/90 hover:border-gray-300"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                            checked
                              ? "bg-[#073763] text-white"
                              : "border border-gray-300 bg-white"
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>

                        <span className="text-xs sm:text-sm font-bold text-[#0E2F52]">
                          {service.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-xl bg-[#F5F8FC] border border-gray-200/80 p-4 text-xs sm:text-sm text-gray-600 space-y-2">
                  <p className="font-bold text-[#0E2F52]">
                    Selected bundle services:
                  </p>
                  <p>
                    {selectedServices.length > 0
                      ? selectedServices
                          .map(
                            (id) =>
                              BUNDLE_SERVICE_OPTIONS.find((s) => s.id === id)
                                ?.label ?? id,
                          )
                          .join(", ")
                      : "None selected yet"}
                  </p>
                  {submittedReference && (
                    <p className="text-xs font-semibold text-[#0A3A66] pt-1">
                      Enquiry reference: {submittedReference} (no payment or
                      order taken).
                    </p>
                  )}
                </div>
              )}
            </div>

            <div className="px-6 sm:px-8 py-4 border-t border-gray-100 flex items-center justify-between gap-4 bg-white">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={handleStartOver}
                  className="text-xs font-semibold text-gray-500 hover:text-[#0E2F52] transition-colors cursor-pointer"
                >
                  Start over
                </button>

                {stepIndex > 0 && (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A3A66] hover:text-[#0E2F52] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Back</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleContinue}
                className="inline-flex items-center justify-center gap-2 bg-[#073763] hover:bg-[#0E2F52] text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <span>{stepIndex === 7 ? "Finish enquiry" : "Continue"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section
        id="privacy"
        aria-label="How we use what you share"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                PRIVACY &amp; YOUR DETAILS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              How we use what you share
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Your details are used to respond to this request. Here&apos;s the
              plain-English version.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PRIVACY_CARDS.map((card) => {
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
        aria-label="Tailored bundle quotes, answered"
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
              Tailored bundle quotes, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Prefer to talk?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Start the request and a specialist will follow up, or ask
                    for a call back. It&apos;s consultative &mdash; nothing is
                    ordered from this page.
                  </p>

                  <Link
                    href="#quote-request"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Start a quote request</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/quote/3.png"
                  alt="Specialist reviewing tailored bundle architecture and analytics"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {QUOTE_FAQ_ITEMS.map((item) => {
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
            {QUOTE_RELATED_PAGES.map((page) => (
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
        aria-label="Request a tailored bundle quote"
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
                  READY WHEN YOU ARE
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Request a tailored bundle
                <br />
                quote
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Choose your services in a few short steps and a specialist will
                review and follow up. Enquiry only &mdash; no payment, no order,
                no pre-ticked marketing, and no discount, turnaround or single
                bill implied.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#quote-request"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Start a quote request</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Speak to a specialist</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                This page is consultative &mdash; nothing is ordered, activated
                or billed here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
