"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Info,
  Plus,
  Shield,
  X,
} from "lucide-react";

type EstimatePeriodId = "monthly" | "year" | "24-months";

interface EstimateServiceOption {
  readonly id: string;
  readonly label: string;
  readonly costSublabel: string;
  readonly illustrativeMonthly: number;
}

interface EstimatePeriodOption {
  readonly id: EstimatePeriodId;
  readonly label: string;
  readonly multiplier: number;
  readonly periodLabel: string;
}

interface HowToReadCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SavingsFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface SavingsRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const ESTIMATE_SERVICES: readonly EstimateServiceOption[] = [
  {
    id: "broadband",
    label: "Broadband",
    costSublabel: "Your home internet",
    illustrativeMonthly: 30,
  },
  {
    id: "phone-voice",
    label: "Phone / voice",
    costSublabel: "Your home or business phone",
    illustrativeMonthly: 15,
  },
  {
    id: "mobile",
    label: "Mobile",
    costSublabel: "Your mobile plan",
    illustrativeMonthly: 20,
  },
  {
    id: "tv",
    label: "TV",
    costSublabel: "Your TV package",
    illustrativeMonthly: 25,
  },
] as const;

const ESTIMATE_PERIODS: readonly EstimatePeriodOption[] = [
  { id: "monthly", label: "Monthly", multiplier: 1, periodLabel: "a month" },
  { id: "year", label: "A year", multiplier: 12, periodLabel: "a year" },
  {
    id: "24-months",
    label: "Over 24 months",
    multiplier: 24,
    periodLabel: "over 24 months",
  },
] as const;

const HOW_TO_READ_CARDS: readonly HowToReadCardItem[] = [
  {
    id: "its-an-estimate",
    icon: Clock,
    title: "It's an estimate",
    description:
      "It reflects the figures you entered against sample bundle prices \u2014 not a quote, and not a confirmed price for your address.",
  },
  {
    id: "like-for-like",
    icon: CreditCard,
    title: "Like for like",
    description:
      "We compare over the same period and assume similar inclusions. Real plans differ, so check what each actually includes.",
  },
  {
    id: "no-guarantee",
    icon: Shield,
    title: "No guarantee",
    description:
      "A difference here isn't a promised saving. Any genuine saving, fees and terms are confirmed only in a quote.",
  },
] as const;

const SAVINGS_FAQ_ITEMS: readonly SavingsFaqItem[] = [
  {
    id: "is-this-my-actual-saving",
    question: "Is this my actual saving?",
    answer:
      "No. It's an estimate based on the current costs you entered and illustrative Zoiko bundle prices. It isn't a quote, and no saving is guaranteed \u2014 your real price and any genuine saving are confirmed only in a quote.",
  },
  {
    id: "where-do-the-zoiko-prices-come-from",
    question: "Where do the Zoiko prices come from?",
    answer:
      "They are illustrative sample figures used for comparison only. Availability, speeds, inclusions and confirmed pricing (ex VAT or inclusive as stated) depend on your address and chosen services.",
  },
  {
    id: "do-i-have-to-enter-my-current-costs",
    question: "Do I have to enter my current costs?",
    answer:
      "No. You can leave anything blank if you're not sure \u2014 we only estimate from the figures you enter and never assume what you pay now.",
  },
  {
    id: "why-compare-over-the-same-period",
    question: "Why compare over the same period?",
    answer:
      "Comparing monthly, yearly, or 24-month figures over the same timeframe keeps the comparison consistent rather than mixing different billing windows.",
  },
  {
    id: "does-this-account-for-different-inclusions",
    question: "Does this account for different inclusions?",
    answer:
      "No. The estimator lines up basic figures over the same period and does not automatically adjust for different features, data allowances, call packages, hardware or contract terms.",
  },
  {
    id: "does-this-create-an-order",
    question: "Does this create an order?",
    answer:
      "No. Using the estimator does not place an order, take payment, activate a service, or lock in a price.",
  },
] as const;

const SAVINGS_RELATED_PAGES: readonly SavingsRelatedPageItem[] = [
  { title: "Start an estimate", href: "#start-estimate" },
  { title: "Choose Your Services", href: "#start-estimate" },
  { title: "Tailored Bundle Quote", href: "/tailored-bundle-quote" },
  { title: "Compare Home Bundles", href: "/compare-home-bundles" },
  { title: "All Bundles", href: "/bundles" },
  { title: "Check Availability", href: "/check-availability" },
] as const;

export default function SeeYourSavingsSections() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "broadband",
  ]);
  const [currentCosts, setCurrentCosts] = useState<Record<string, string>>({
    broadband: "",
    "phone-voice": "",
    mobile: "",
    tv: "",
  });
  const [selectedPeriod, setSelectedPeriod] =
    useState<EstimatePeriodId>("monthly");
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "is-this-my-actual-saving",
  );

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCostChange = (id: string, value: string) => {
    setCurrentCosts((prev) => ({ ...prev, [id]: value }));
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const activePeriod =
    ESTIMATE_PERIODS.find((p) => p.id === selectedPeriod) ??
    ESTIMATE_PERIODS[0];

  const activeServices = ESTIMATE_SERVICES.filter((s) =>
    selectedServices.includes(s.id),
  );

  const enteredMonthlyTotal = activeServices.reduce((sum, service) => {
    const parsed = parseFloat(currentCosts[service.id] ?? "");
    return Number.isFinite(parsed) && parsed > 0 ? sum + parsed : sum;
  }, 0);

  const illustrativeBundleTotal =
    activeServices.reduce(
      (sum, service) => sum + service.illustrativeMonthly,
      0,
    ) * activePeriod.multiplier;

  const hasEnteredAnyCost = enteredMonthlyTotal > 0;
  const userPeriodTotal = enteredMonthlyTotal * activePeriod.multiplier;
  const estimatedDifference = userPeriodTotal - illustrativeBundleTotal;

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="See your savings sections"
        className="w-full bg-white border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-10 sm:gap-24 lg:gap-36 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#how-it-works"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              How it works
            </Link>
            <Link
              href="#start-estimate"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Your estimate
            </Link>
            <Link
              href="#what-it-means"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What it means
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
        aria-label="An estimate — not a quote or a guaranteed saving"
        className="w-full bg-white pt-10 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                An estimate &mdash; not a quote or a guaranteed saving
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This tool compares the figures you enter for what you pay now
                against an illustrative Zoiko bundle, over the same period.
                It&apos;s an estimate to help you think it through &mdash; the
                bundle prices are samples, nothing is confirmed for your
                address, and no saving is guaranteed. Your real price and any
                genuine saving are set out only in a quote.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        aria-label="Honest, like for like"
        className="w-full bg-white py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW IT WORKS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2 leading-tight">
              Honest, like for like
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Three simple steps, using your own numbers.
            </p>
          </div>

          <div className="max-w-2xl mx-auto space-y-5">
            <div className="flex items-start gap-4">
              <span className="text-xs font-bold text-gray-400 pt-0.5 shrink-0">
                1.
              </span>
              <span className="w-5 h-5 rounded-full bg-[#EEF4FA] text-[#0A3A66] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                1
              </span>
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  Pick services &amp; enter your costs
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Choose the services you&apos;d bundle, and type in what you
                  pay now for each.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xs font-bold text-gray-400 pt-0.5 shrink-0">
                2.
              </span>
              <span className="w-5 h-5 rounded-full bg-[#EEF4FA] text-[#0A3A66] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                2
              </span>
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  We compare over the same period
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Everything is lined up over the period you choose, so
                  it&apos;s like for like.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-xs font-bold text-gray-400 pt-0.5 shrink-0">
                3.
              </span>
              <span className="w-5 h-5 rounded-full bg-[#EEF4FA] text-[#0A3A66] font-bold text-[11px] flex items-center justify-center shrink-0 mt-0.5">
                3
              </span>
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  See an estimate, explained
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  We show the difference and explain the assumptions &mdash;
                  it&apos;s an estimate, not a quote.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="start-estimate"
        aria-label="Build your estimate"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                YOUR ESTIMATE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              Build your estimate
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Pick services, enter your current costs, and choose a period.
              Leave anything blank if you&apos;re not sure &mdash; we&apos;ll
              only estimate from what you enter.
            </p>
          </div>

          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-7">
            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] mb-3.5">
                1. Which services would you bundle?
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ESTIMATE_SERVICES.map((service) => {
                  const isChecked = selectedServices.includes(service.id);

                  return (
                    <button
                      key={service.id}
                      type="button"
                      role="checkbox"
                      aria-checked={isChecked}
                      onClick={() => toggleService(service.id)}
                      className={`w-full rounded-xl px-4 py-3.5 flex items-center gap-3 text-left transition-all cursor-pointer border ${
                        isChecked
                          ? "bg-[#EEF5FC] border-[#0A3A66]"
                          : "bg-white border-gray-200/90 hover:border-gray-300"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 transition-colors ${
                          isChecked
                            ? "bg-[#073763] text-white"
                            : "border border-gray-300 bg-white"
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>

                      <span className="text-xs sm:text-sm font-bold text-[#0E2F52]">
                        {service.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline gap-2 mb-3.5">
                <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                  2. What do you pay now?
                </h3>
                <span className="text-[11px] text-gray-400">
                  (your current monthly cost, incl VAT)
                </span>
              </div>

              {activeServices.length > 0 ? (
                <div className="space-y-3">
                  {activeServices.map((service) => (
                    <div
                      key={service.id}
                      className="rounded-xl border border-gray-200/90 bg-white px-4 py-3 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <label
                          htmlFor={`cost-${service.id}`}
                          className="block text-xs sm:text-sm font-bold text-[#0E2F52] leading-snug"
                        >
                          {service.label}
                        </label>
                        <span className="block text-[11px] text-gray-400 mt-0.5">
                          {service.costSublabel}
                        </span>
                      </div>

                      <input
                        id={`cost-${service.id}`}
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={currentCosts[service.id] ?? ""}
                        onChange={(e) =>
                          handleCostChange(service.id, e.target.value)
                        }
                        className="w-28 sm:w-32 rounded-lg border border-gray-200 px-3 py-2 text-xs sm:text-sm text-right text-[#0E2F52] placeholder:text-gray-300 focus:outline-none focus:border-[#0A3A66]"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-gray-200/80 bg-[#F5F8FC] px-4 py-3 text-xs text-gray-500">
                  Select at least one service above to enter your current
                  monthly cost.
                </div>
              )}
            </div>

            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] mb-3">
                3. Over what period?
              </h3>

              <div className="inline-flex rounded-lg border border-gray-200/90 bg-white p-0.5">
                {ESTIMATE_PERIODS.map((period) => {
                  const isActive = selectedPeriod === period.id;

                  return (
                    <button
                      key={period.id}
                      type="button"
                      onClick={() => setSelectedPeriod(period.id)}
                      className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#073763] text-white"
                          : "text-gray-600 hover:text-[#0E2F52]"
                      }`}
                    >
                      {period.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-gray-200/90 overflow-hidden">
              <div className="px-4 py-3 bg-white text-xs text-gray-500">
                {hasEnteredAnyCost ? (
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span>
                      Your current cost ({activePeriod.periodLabel}):{" "}
                      <strong className="text-[#0E2F52]">
                        &pound;{userPeriodTotal.toFixed(0)}
                      </strong>
                    </span>
                    <span>
                      Illustrative difference:{" "}
                      <strong className="text-[#0E2F52]">
                        {estimatedDifference >= 0
                          ? `\u00A3${estimatedDifference.toFixed(0)} difference`
                          : `\u00A3${Math.abs(estimatedDifference).toFixed(0)} higher`}
                      </strong>
                    </span>
                  </div>
                ) : (
                  <span>
                    Enter at least one current cost above to see your estimate{" "}
                    {activePeriod.periodLabel}.
                  </span>
                )}
              </div>

              <div className="px-4 py-3 bg-[#F5F8FC] border-t border-gray-200/70 flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-[#0E2F52]">
                  Illustrative Zoiko bundle ({activePeriod.periodLabel})
                </span>
                <span className="text-xs sm:text-sm font-extrabold text-[#0E2F52]">
                  &pound;{illustrativeBundleTotal.toFixed(0)}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-gray-400 leading-relaxed">
              The Zoiko figures are illustrative samples, not a quote or a
              confirmed price for your address. The estimate uses only the
              current costs you entered. No saving is guaranteed.
            </p>
          </div>
        </div>
      </section>

      <section
        id="what-it-means"
        aria-label="How to read your estimate"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT IT MEANS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              How to read your estimate
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A few honest points so the number makes sense.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {HOW_TO_READ_CARDS.map((card) => {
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

          <div className="flex justify-center">
            <Link
              href="/tailored-bundle-quote"
              className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-sm group"
            >
              <span>Request a tailored bundle quote</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Savings estimates, answered"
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
              Savings estimates, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Ready to see the real figures?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    An estimate is a starting point. For actual prices and any
                    genuine saving, request a tailored bundle quote &mdash;
                    confirmed for your address.
                  </p>

                  <Link
                    href="/tailored-bundle-quote"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Request a quote</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/see/1.png"
                  alt="Analytics dashboard showing bundle cost comparison and savings trend"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {SAVINGS_FAQ_ITEMS.map((item) => {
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
            {SAVINGS_RELATED_PAGES.map((page) => (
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
        aria-label="Turn an estimate into a real quote"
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
                  SEE THE REAL FIGURES
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Turn an estimate into a
                <br />
                real quote
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                An estimate helps you weigh it up. For your actual price,
                confirmed per address, and any genuine saving set out in full,
                request a tailored bundle quote &mdash; enquiry only, no
                obligation.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#start-estimate"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Start estimate</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="/tailored-bundle-quote"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Request a tailored quote</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                Estimate only &mdash; not a quote, not a guaranteed saving, and
                no price represented as live.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
