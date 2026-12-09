"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  Hourglass,
  Info,
  PhoneCall,
  Plus,
  Smartphone,
  Wifi,
  X,
} from "lucide-react";

type SetupModeId = "home" | "business";

interface BuilderServiceItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly homeDescription: string;
  readonly businessDescription: string;
}

interface NextRouteCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface BuilderFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface BuilderRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const BUILDER_SERVICES: readonly BuilderServiceItem[] = [
  {
    id: "broadband",
    icon: Wifi,
    title: "Broadband",
    homeDescription: "Your home internet \u2014 full or part fibre by address.",
    businessDescription:
      "Business connectivity \u2014 full or part fibre checked per premises.",
  },
  {
    id: "phone-voice",
    icon: PhoneCall,
    title: "Phone / voice",
    homeDescription: "A home digital phone over your broadband.",
    businessDescription:
      "Business voice (VoIP) \u2014 scoped per user, needs power and broadband.",
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile",
    homeDescription: "A SIM or eSIM with data and calls.",
    businessDescription:
      "Business mobile \u2014 SIM or eSIM plans checked against coverage.",
  },
] as const;

const NEXT_ROUTE_CARDS: readonly NextRouteCardItem[] = [
  {
    id: "see-your-savings",
    icon: CreditCard,
    title: "See your savings",
    description:
      "Enter your own current costs and get an estimate against an illustrative bundle \u2014 not a quote, and no saving guaranteed.",
  },
  {
    id: "request-a-tailored-quote",
    icon: Hourglass,
    title: "Request a tailored quote",
    description:
      "Send your basket to a specialist for a quote confirmed for your address. Enquiry only \u2014 no payment, no order.",
  },
] as const;

const BUILDER_FAQ_ITEMS: readonly BuilderFaqItem[] = [
  {
    id: "does-choosing-services-order-anything",
    question: "Does choosing services order anything?",
    answer:
      "No. It's just a starting point \u2014 no purchase, no payment, and no price is shown. We carry your choices to an estimate or a tailored quote, where everything is checked.",
  },
  {
    id: "why-arent-prices-shown-here",
    question: "Why aren't prices shown here?",
    answer:
      "Availability, speeds, voice sizing and terms depend on your setup and premises. Prices are shown when you move to an estimate (illustrative) or a quote (confirmed where suitable).",
  },
  {
    id: "can-i-take-any-combination",
    question: "Can I take any combination?",
    answer:
      "You can select whichever services interest you here, though actual availability and suitability are always checked per address or setup.",
  },
  {
    id: "is-this-for-home-or-business",
    question: "Is this for home or business?",
    answer:
      "Both. Toggle between For my home and For my business to adjust the service descriptions as you build your list.",
  },
  {
    id: "will-my-choices-be-saved",
    question: "Will my choices be saved?",
    answer:
      "Your selected services stay active on this page as you build your bundle, and you can change or clear them at any time.",
  },
  {
    id: "do-you-promise-a-bundle-saving",
    question: "Do you promise a bundle saving?",
    answer:
      "No. We don't imply or promise a bundle saving unless it genuinely applies and is clearly set out in a quote.",
  },
] as const;

const BUILDER_RELATED_PAGES: readonly BuilderRelatedPageItem[] = [
  { title: "Start building", href: "#choose-your-services" },
  { title: "See Your Savings", href: "/see-your-savings" },
  { title: "Tailored Bundle Quote", href: "/tailored-bundle-quote" },
  { title: "Compare Home Bundles", href: "/compare-home-bundles" },
  { title: "Compare Business Bundles", href: "/compare-business-bundles" },
  { title: "All Bundles", href: "/bundles" },
] as const;

export default function ChooseYourServicesSections() {
  const [setupMode, setSetupMode] = useState<SetupModeId>("home");
  const [addedServiceIds, setAddedServiceIds] = useState<string[]>([]);
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "does-choosing-services-order-anything",
  );

  const handleToggleService = (id: string) => {
    setAddedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const addedLabels = BUILDER_SERVICES.filter((s) =>
    addedServiceIds.includes(s.id),
  ).map((s) => s.title);

  return (
    <div className="text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      <nav
        aria-label="Choose your services sections"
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
              href="#choose-your-services"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Build your bundle
            </Link>
            <Link
              href="#next-steps"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Next steps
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
        aria-label="A starting point — not an order"
        className="w-full bg-white pt-10 pb-8 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A starting point &mdash; not an order
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Choosing services here just sets up what you&apos;re interested
                in. No purchase is made, no price is shown, and availability
                isn&apos;t confirmed. We carry your choices to an estimate or a
                tailored quote, where everything is checked for you &mdash; and
                we won&apos;t promise a saving or a benefit that isn&apos;t
                confirmed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-works"
        aria-label="Build it your way"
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
              Build it your way
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Pick a setup, add services, and continue when you&apos;re ready.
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
                  Choose home or business
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  The services shown adjust to suit a home or a business.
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
                  Add the services you want
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  Tap to add or remove &mdash; take only what suits you.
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
                  Continue to an estimate or quote
                </h3>
                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                  We carry your basket through &mdash; no re-entering, no
                  obligation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="choose-your-services"
        aria-label="Choose your services"
        className="w-full bg-[#F5F8FC] py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                BUILD YOUR BUNDLE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
              Choose your services
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Pick a setup, then add the services you&apos;d like. You can
              change this any time &mdash; nothing is ordered.
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div
              role="tablist"
              aria-label="Setup type"
              className="inline-flex rounded-lg border border-gray-200/90 bg-white p-0.5 shadow-2xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={setupMode === "home"}
                onClick={() => setSetupMode("home")}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  setupMode === "home"
                    ? "bg-[#073763] text-white"
                    : "text-[#0E2F52] hover:bg-[#F5F8FC]"
                }`}
              >
                For my home
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={setupMode === "business"}
                onClick={() => setSetupMode("business")}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer ${
                  setupMode === "business"
                    ? "bg-[#073763] text-white"
                    : "text-[#0E2F52] hover:bg-[#F5F8FC]"
                }`}
              >
                For my business
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
            {BUILDER_SERVICES.map((service) => {
              const IconComponent = service.icon;
              const isAdded = addedServiceIds.includes(service.id);
              const description =
                setupMode === "home"
                  ? service.homeDescription
                  : service.businessDescription;

              return (
                <button
                  key={service.id}
                  type="button"
                  aria-pressed={isAdded}
                  onClick={() => handleToggleService(service.id)}
                  className={`rounded-2xl p-6 flex flex-col justify-between text-left transition-all cursor-pointer ${
                    isAdded
                      ? "bg-[#EEF5FC] border-[1.5px] border-[#0A3A66] shadow-xs"
                      : "bg-white border border-gray-200/90 hover:border-gray-300 shadow-2xs"
                  }`}
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center mb-5 shrink-0">
                      <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                    </div>

                    <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-1.5 leading-snug">
                      {service.title}
                    </h3>

                    <p className="text-xs text-gray-500 leading-relaxed mb-6">
                      {description}
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-2 pt-1">
                    <span className="text-xs font-bold text-[#0A3A66]">
                      {isAdded ? "Added" : "Add"}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-4.5 h-4.5 rounded-full flex items-center justify-center transition-colors ${
                        isAdded
                          ? "bg-[#073763] text-white"
                          : "bg-white border border-gray-300"
                      }`}
                    >
                      {isAdded && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:px-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 shadow-2xs">
            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Your bundle
              </h3>
              <p className="text-xs text-gray-400 mt-1">
                {addedLabels.length > 0
                  ? `${setupMode === "home" ? "Home" : "Business"} selection: ${addedLabels.join(", ")}`
                  : "Nothing added yet \u2014 tap a service above to add it."}
              </p>
              <p className="text-xs font-semibold text-gray-500 mt-3">
                {addedLabels.length > 0
                  ? `${addedLabels.length} service${addedLabels.length === 1 ? "" : "s"} selected`
                  : "No services added yet"}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/see-your-savings"
                className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F5F8FC] text-[#0E2F52] border border-gray-200 font-bold text-xs px-4 py-2.5 rounded-lg transition-colors"
              >
                <span>See your savings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>

              <Link
                href="/tailored-bundle-quote"
                className="inline-flex items-center gap-1.5 bg-[#FDE68A] hover:bg-[#F5B82E] text-[#0E2F52] font-bold text-xs px-4 py-2.5 rounded-lg transition-colors"
              >
                <span>Request a tailored quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section
        id="next-steps"
        aria-label="Where your choices go"
        className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                NEXT STEPS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2 leading-tight">
              Where your choices go
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Two honest routes &mdash; neither is an order.
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            {NEXT_ROUTE_CARDS.map((card) => {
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
        aria-label="Building a bundle, answered"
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
              Building a bundle, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Not sure what to pick?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Add whatever interests you &mdash; you can change it any
                    time. Nothing is ordered, and you&apos;ll see honest detail
                    at the estimate or quote step.
                  </p>

                  <Link
                    href="#choose-your-services"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Start building</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-gray-200/80 shadow-xs bg-white">
                <Image
                  src="/Images/see/2.png"
                  alt="Team collaborating around bundle planning charts and analytics display"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {BUILDER_FAQ_ITEMS.map((item) => {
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
            {BUILDER_RELATED_PAGES.map((page) => (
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
        aria-label="Build your bundle, your way"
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
                  READY TO BUILD?
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Build your bundle, your
                <br />
                way
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Choose a home or business setup, add the services you want, and
                continue to an estimate or a tailored quote. It&apos;s a
                starting point &mdash; no purchase, no price, and no saving
                implied unless it genuinely applies.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="#choose-your-services"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Start building</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>How it works</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                A starting point only &mdash; not an order, no price shown, and
                nothing guaranteed here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
