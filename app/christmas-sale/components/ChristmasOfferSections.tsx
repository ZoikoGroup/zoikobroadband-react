"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Check,
  DollarSign,
  FileText,
  Gauge,
  Minus,
  Plus,
  Receipt,
  ShieldCheck,
} from "lucide-react";

type DemoStatus =
  | "Eligible"
  | "Not eligible for offer"
  | "No coverage"
  | "Plan unavailable"
  | "Pricing error";

const PLANS = [
  "Entry / Value",
  "Everyday Fibre",
  "High Demand",
  "Gigabit / Premium",
] as const;

const DEMO_RESULTS = [
  "Eligible",
  "Not eligible for offer",
  "No coverage",
  "Plan unavailable",
  "Pricing error",
] as const;

const BEFORE_ORDER_CARDS = [
  {
    title: "Actual speed and access technology",
    description:
      "Availability and speed are confirmed for your address, not a guaranteed universal speed.",
    image: "/Images/christmas/11.png",
    alt: "Network switch and ethernet cables for broadband speed and access technology",
    icon: Gauge,
  },
  {
    title: "Contract and scheduled price rises",
    description:
      "12- or 24-month options where the plan is eligible, with the price-rise schedule in pounds and pence and full-term estimated cost.",
    image: "/Images/christmas/12.png",
    alt: "Contract paperwork and calculator showing schedule and costs",
    icon: Calendar,
  },
  {
    title: "Setup and all upfront costs",
    description:
      "Activation fee shown separately. Router and installation fees remain separate and are not discounted by default.",
    image: "/Images/christmas/13.png",
    alt: "Wireless broadband router connected with network cable",
    icon: DollarSign,
  },
] as const;

const BEFORE_ORDER_BOTTOM_BARS = [
  {
    title: "Pre-contract summary",
    description: "Your required pre-contract summary before checkout.",
    icon: FileText,
  },
  {
    title: "Cancellation and refund rights",
    description: "Set out clearly before you commit.",
    icon: ShieldCheck,
  },
  {
    title: "Total due today",
    description: "Exactly what you&apos;ll pay at order, shown up front.",
    icon: Receipt,
  },
] as const;

const OFFER_TERMS = [
  "25% off the first six monthly broadband access charges on selected eligible 12- or 24-month residential contracts.",
  "From billing month 7 onward, the standard broadband access price applies.",
  "The activation charge may be waived only where cost-approved, capped at £30.",
  "Router and installation discounts are excluded.",
  "Eligibility is specific to your postcode and address.",
  "Can&apos;t be combined with overlapping Zoiko Broadband and Zoiko Telecom discounts for the same service. No stacking or cash alternative.",
  "Existing contracted discounts are honoured.",
] as const;

const FAQS = [
  {
    question: "Is it 25% off for the whole contract?",
    answer:
      "No. The 25% discount applies to your first six monthly broadband access charges only. From billing month 7, you pay the standard broadband access price.",
  },
  {
    question: 'What does "First-year cost" mean?',
    answer:
      "It shows the combined first-year broadband access charges across six discounted months plus six months at the standard price, before any separate fees or scheduled price rises.",
  },
  {
    question: "What if I choose a 24-month contract?",
    answer:
      "Where eligible, you still receive 25% off the first six monthly broadband access charges, followed by the standard access price for the remainder of your 24-month term.",
  },
  {
    question: "Will I get the speed shown?",
    answer:
      "Estimated speeds and available access technology are confirmed for your specific postcode and address before you order.",
  },
  {
    question: "Is the activation charge free?",
    answer:
      "Activation charges are shown separately; a waiver may apply only where cost-approved and capped at £30.",
  },
  {
    question: "When does the offer end?",
    answer: "The Christmas offer runs through 10 January 2027, 23:59 UK time.",
  },
] as const;

export default function ChristmasOfferSections() {
  const [postcode, setPostcode] = useState("");
  const [selectedPlan, setSelectedPlan] = useState<string>(PLANS[0]);
  const [demoResult, setDemoResult] = useState<DemoStatus>("Eligible");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
    <>
      {/* Section 1: Check Availability at Your Address */}
      <section className="relative w-full bg-[#f4f9fe] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 overflow-hidden rounded-[28px] border border-[#e3edf6] bg-white shadow-[0_24px_55px_-22px_rgba(12,38,64,0.16)] lg:grid-cols-12">
            {/* Left Image Column */}
            <div className="relative min-h-[380px] lg:col-span-6 lg:min-h-[480px]">
              <Image
                src="/Images/christmas/10.png"
                alt="Residential home exterior eligible for broadband availability check"
                fill
                className="object-cover"
              />

              {/* Overlaid Info Badges */}
              <div className="relative z-10 flex h-full flex-col justify-end gap-3 p-4 sm:p-6">
                <div className="flex items-center gap-3.5 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_14px_30px_-10px_rgba(12,38,64,0.22)] backdrop-blur-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5b43c] text-[#0c2640]">
                    <Gauge className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight text-[#0c2640]">
                      Actual speed and access technology
                    </p>
                    <p className="mt-0.5 text-sm leading-tight text-[#5c7084]">
                      shown for your address
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl bg-white/95 px-4 py-3 shadow-[0_14px_30px_-10px_rgba(12,38,64,0.22)] backdrop-blur-sm">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5b43c] text-[#0c2640]">
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight text-[#0c2640]">
                      Contract, price rises and upfront costs
                    </p>
                    <p className="mt-0.5 text-sm leading-tight text-[#5c7084]">
                      shown before you order
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <div className="flex flex-col justify-center bg-white p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <h2 className="text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0c2640] sm:text-[40px] lg:text-[42px]">
                Check availability
                <br />
                at your address
              </h2>

              <p className="mt-3 max-w-[460px] text-sm leading-[1.6] text-[#5c7084] sm:text-[15px]">
                Eligibility for plans and the Christmas offer is specific to
                your postcode and address. We never assume you&apos;re eligible.
              </p>

              <form
                onSubmit={(e) => e.preventDefault()}
                className="mt-6 space-y-5"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="postcode-input"
                      className="block text-sm font-semibold text-[#0c2640]"
                    >
                      Postcode
                    </label>
                    <input
                      id="postcode-input"
                      type="text"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      placeholder="e.g. SW1A 1AA"
                      className="mt-1.5 w-full rounded-xl border border-[#dce6f0] bg-white px-4 py-2.5 text-sm text-[#0c2640] placeholder-[#94a6b8] outline-none transition focus:border-[#154c79]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="plan-select"
                      className="block text-sm font-semibold text-[#0c2640]"
                    >
                      Plan
                    </label>
                    <select
                      id="plan-select"
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-[#dce6f0] bg-white px-4 py-2.5 text-sm font-medium text-[#0c2640] outline-none transition focus:border-[#154c79]"
                    >
                      {PLANS.map((plan) => (
                        <option key={plan} value={plan}>
                          {plan}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Demo Result Pills */}
                <div>
                  <p className="text-sm font-semibold text-[#0c2640]">
                    Demo result to preview
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {DEMO_RESULTS.map((status) => {
                      const active = demoResult === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setDemoResult(status)}
                          className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition ${
                            active
                              ? "border-[#154c79] bg-[#eef5fc] font-semibold text-[#154c79]"
                              : "border-[#e3edf6] bg-white text-[#5c7084] hover:border-[#c9d9e8] hover:text-[#0c2640]"
                          }`}
                        >
                          {status}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="pt-1">
                  <a
                    href="#"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#154c79] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_-10px_rgba(21,76,121,0.5)] transition hover:bg-[#103b5e]"
                  >
                    Check availability
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Before You Order, You'll See */}
      <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
        {/* Decorative Shapes */}
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[12%] top-20 hidden text-[#154c79] md:block"
        >
          <path
            d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
            fill="currentColor"
          />
        </svg>

        <svg
          width="40"
          height="12"
          viewBox="0 0 40 12"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[7%] top-36 hidden text-[#9c3f63] md:block"
        >
          <path
            d="M2 9C6 2 10 2 14 6C18 10 22 10 26 6C30 2 34 2 38 8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-[16%] top-28 hidden text-[#f5b43c] md:block"
        >
          <path
            d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
            fill="currentColor"
          />
        </svg>

        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="mx-auto max-w-[660px] text-center">
            <h2 className="text-[34px] font-bold leading-[1.15] tracking-[-0.025em] text-[#0c2640] sm:text-[44px] lg:text-[48px]">
              Before you order,{" "}
              <span className="relative inline-block text-[#1b5485]">
                <span className="relative z-10">you&apos;ll see</span>
                <span
                  className="absolute bottom-1 left-0 right-0 z-0 h-2.5 rounded-full bg-[#f7d894]"
                  aria-hidden="true"
                />
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-[540px] text-sm leading-[1.6] text-[#55697e] sm:text-[15px]">
              No surprises. Everything that affects what you pay and what you
              get is shown for your address before checkout.
            </p>
          </div>

          {/* 3 Main Image Cards */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {BEFORE_ORDER_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="flex flex-col overflow-hidden rounded-[24px] border border-[#e5eef6] bg-white shadow-[0_18px_40px_-20px_rgba(12,38,64,0.12)]"
                >
                  <div className="relative h-48 w-full overflow-hidden sm:h-52">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="relative flex-1 px-6 pb-6 pt-8">
                    {/* Floating Icon Badge */}
                    <div className="absolute -top-5 left-6 flex h-10 w-10 items-center justify-center rounded-xl border border-[#e3edf6] bg-white text-[#154c79] shadow-md">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    <h3 className="text-[18px] font-bold leading-snug text-[#0c2640]">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-[1.6] text-[#5c7084]">
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 3 Bottom Summary Pills */}
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
            {BEFORE_ORDER_BOTTOM_BARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#e5eef6] bg-white px-5 py-4 shadow-[0_12px_28px_-16px_rgba(12,38,64,0.1)]"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#f5b43c] text-[#0c2640]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#0c2640]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm leading-[1.5] text-[#5c7084]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Christmas Offer Terms & Frequently Asked Questions */}
      <section className="relative w-full bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Card: Christmas Offer Terms */}
            <div className="rounded-[28px] border border-[#e3edf6] bg-white p-6 shadow-[0_20px_45px_-20px_rgba(12,38,64,0.12)] sm:p-8 lg:col-span-5">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#0c2640] sm:text-[26px]">
                Christmas offer terms
              </h2>
              <p className="mt-1.5 text-sm text-[#5c7084]">
                Zoiko Broadband UK · home · runs through 10 January 2027, 23:59
                UK time
              </p>

              <ul className="mt-6 space-y-4">
                {OFFER_TERMS.map((term) => (
                  <li key={term} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eaf3fb] text-[#154c79]">
                      <Check
                        className="h-3 w-3 stroke-[2.5]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="text-sm leading-[1.55] text-[#4b5f73]">
                      {term}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Column: Frequently Asked Questions */}
            <div className="lg:col-span-7">
              <h2 className="text-[24px] font-bold tracking-[-0.02em] text-[#0c2640] sm:text-[28px]">
                Frequently asked questions
              </h2>

              <div className="mt-5 flex flex-col gap-3.5">
                {FAQS.map((faq, index) => {
                  const isOpen = openFaqIndex === index;
                  return (
                    <div
                      key={faq.question}
                      className="rounded-2xl border border-[#e3edf6] bg-white px-5 py-4 shadow-[0_12px_28px_-18px_rgba(12,38,64,0.1)]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <span className="text-sm font-bold text-[#0c2640] sm:text-[15px]">
                          {faq.question}
                        </span>
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition ${
                            isOpen
                              ? "bg-[#f5b43c] text-[#0c2640]"
                              : "bg-[#eaf3fb] text-[#154c79]"
                          }`}
                        >
                          {isOpen ? (
                            <Minus
                              className="h-3.5 w-3.5 stroke-[2.5]"
                              aria-hidden="true"
                            />
                          ) : (
                            <Plus
                              className="h-3.5 w-3.5 stroke-[2.5]"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                      </button>

                      {isOpen ? (
                        <p className="mt-3 pr-8 text-sm leading-[1.6] text-[#5c7084]">
                          {faq.answer}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
