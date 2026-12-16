"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowLeftRight,
  Clock,
  HelpCircle,
  Info,
  MapPin,
  Minus,
  Phone,
  Plus,
  Router,
  Shield,
  User,
  Wifi,
} from "lucide-react";

interface FibreMeaningCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface FibreOptionCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly boldLead: string;
  readonly description: string;
}

interface FibreVsWifiCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface FibreSpeedCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface FibrePhoneSafetyCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface FibreFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface FibreRelatedGuideItem {
  readonly title: string;
  readonly href: string;
}

const FIBRE_MEANING_CARDS: readonly FibreMeaningCardItem[] = [
  {
    id: "fibre-optic",
    icon: ArrowLeftRight,
    title: "Fibre optic",
    description:
      "Glass or plastic strands that carry data as light. It\u2019s fast and consistent over distance, which is why \u201cfull fibre\u201d runs it right to your home.",
  },
  {
    id: "copper",
    icon: Activity,
    title: "Copper",
    description:
      "Traditional phone-line wiring. It still works well over shorter distances, but performance drops the further the signal travels from the cabinet.",
  },
  {
    id: "the-street-cabinet",
    icon: Router,
    title: "The street cabinet",
    description:
      "A roadside cabinet where fibre from the exchange meets the copper that runs to homes. \u201cPart fibre\u201d uses fibre to here, then copper to you.",
  },
] as const;

const FIBRE_OPTION_CARDS: readonly FibreOptionCardItem[] = [
  {
    id: "full-fibre-fttp",
    icon: Plus,
    title: "Full fibre \u2014 FTTP",
    boldLead: "Fibre to the Premises.",
    description:
      "Fibre runs all the way to your home. It typically supports the highest, most consistent speeds \u2014 where it\u2019s been built to your address.",
  },
  {
    id: "part-fibre-fttc",
    icon: Minus,
    title: "Part fibre \u2014 FTTC",
    boldLead: "Fibre to the Cabinet.",
    description:
      "Fibre reaches the street cabinet, then copper covers the last stretch to you. Speeds are more dependent on your line and distance.",
  },
  {
    id: "sogea",
    icon: ArrowLeftRight,
    title: "SOGEA",
    boldLead: "Single Order Generic Ethernet Access.",
    description:
      "An FTTC-based broadband service that doesn\u2019t need a traditional phone line \u2014 the same copper final stretch, without a separate line rental.",
  },
] as const;

const FIBRE_VS_WIFI_CARDS: readonly FibreVsWifiCardItem[] = [
  {
    id: "the-fixed-line",
    icon: Minus,
    title: "The fixed line",
    description:
      "The fibre or copper connection delivered to your property. This sets the headroom available \u2014 the most your service can do at the door.",
  },
  {
    id: "your-wi-fi",
    icon: Wifi,
    title: "Your Wi-Fi",
    description:
      "The wireless network inside your home. Walls, distance, interference and devices all affect it \u2014 so Wi-Fi speed in a back room can be lower than the line.",
  },
  {
    id: "why-it-matters",
    icon: Shield,
    title: "Why it matters",
    description:
      "Even on full fibre, poor Wi-Fi can slow devices. Our Improve Your Wi-Fi guide helps \u2014 and we don\u2019t promise flawless wireless in every room.",
  },
] as const;

const FIBRE_SPEED_CARDS: readonly FibreSpeedCardItem[] = [
  {
    id: "full-fibre-speed",
    icon: HelpCircle,
    title: "Full fibre",
    description:
      "Typically supports the highest and most consistent speeds, because there\u2019s no copper to slow the final stretch. Actual plans and speeds vary.",
  },
  {
    id: "part-fibre-speed",
    icon: Clock,
    title: "Part fibre",
    description:
      "A dependable option where full fibre isn\u2019t available yet. Speed is more affected by your line length and quality, so it can vary between homes.",
  },
  {
    id: "estimates-not-guarantees",
    icon: Activity,
    title: "Estimates, not guarantees",
    description:
      "Any speed shown on a check is an estimate, not a guaranteed top speed. Your confirmed figure is given before you order. See \u201cWhich Speed Do I Need?\u201d.",
  },
] as const;

const FIBRE_PHONE_SAFETY_CARDS: readonly FibrePhoneSafetyCardItem[] = [
  {
    id: "digital-voice",
    icon: Phone,
    title: "Digital voice",
    description:
      "On full fibre, a home phone usually becomes a digital voice service through your router, rather than a traditional line. See Home Digital Phone.",
  },
  {
    id: "power-cuts-and-999",
    icon: Shield,
    title: "Power cuts & 999",
    description:
      "A digital phone needs power and broadband, so it may not work in a power cut \u2014 including for 999. Keep a charged mobile as a backup.",
  },
  {
    id: "telecare-and-alarms",
    icon: User,
    title: "Telecare & alarms",
    description:
      "If you rely on your line for a care alarm, telecare or medical equipment, tell us before switching so we can help keep you safe. Don\u2019t test with 999.",
  },
] as const;

const FIBRE_FAQ_ITEMS: readonly FibreFaqItem[] = [
  {
    id: "does-fibre-broadband-mean-fibre-all-the-way",
    question:
      "Does \u201cfibre broadband\u201d mean fibre all the way to my home?",
    answer:
      "Not always. \u201cFull fibre\u201d (FTTP) runs fibre to your premises. \u201cPart fibre\u201d (FTTC/SOGEA) runs fibre only to the street cabinet, then copper to your home. The honest difference is where fibre stops.",
  },
  {
    id: "is-sogea-full-fibre",
    question: "Is SOGEA full fibre?",
    answer:
      "No. SOGEA uses fibre to the street cabinet and copper for the final stretch to your premises, without requiring a separate traditional phone line.",
  },
  {
    id: "will-full-fibre-be-available-at-my-address",
    question: "Will full fibre be available at my address?",
    answer:
      "Whether full fibre (FTTP), part fibre (FTTC/SOGEA) or another option can reach your property is decided at your exact address and can differ even between neighbouring homes.",
  },
  {
    id: "why-is-my-wi-fi-slower-than-plan-speed",
    question: "Why is my Wi-Fi slower than my plan\u2019s speed?",
    answer:
      "Your line brings the connection to your property, while Wi-Fi is the wireless signal inside your home. Distance, walls, interference and device limits can all affect wireless speeds in different rooms.",
  },
  {
    id: "are-the-speeds-on-a-checker-guaranteed",
    question: "Are the speeds on a checker guaranteed?",
    answer:
      "Speed estimates shown during checks are guides rather than a guaranteed maximum. Your confirmed speed figures are provided before you place an order.",
  },
  {
    id: "will-my-phone-still-work-on-fibre",
    question: "Will my phone still work on fibre?",
    answer:
      "Home phone services on fibre typically run as a digital voice service through your router, which requires power and broadband \u2014 meaning it may not work in a power cut, including for 999.",
  },
] as const;

const FIBRE_RELATED_GUIDES: readonly FibreRelatedGuideItem[] = [
  { title: "Broadband Speed Guide", href: "/wired-a-wireless-speed" },
  { title: "Which Speed Do I Need?", href: "/which-speed-do-i-need" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Improve Your Wi-Fi", href: "/change-wi-fi-channel" },
  { title: "Switching Guides", href: "/switching-guides" },
  { title: "Customer FAQs", href: "/help-centre-faqs" },
] as const;

export default function FibreExplainedSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "does-fibre-broadband-mean-fibre-all-the-way",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Fibre explained sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-9 lg:gap-12 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#what-fibre-means"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              What &ldquo;fibre&rdquo; means
            </Link>
            <Link
              href="#compare-fibre-types"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Fibre types
            </Link>
            <Link
              href="#how-it-reaches-you"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              How it reaches you
            </Link>
            <Link
              href="#fibre-vs-wifi"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Fibre vs Wi-Fi
            </Link>
            <Link
              href="#speeds"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Speeds
            </Link>
            <Link
              href="#phone-and-safety"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Phone &amp; safety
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
        id="what-fibre-means"
        aria-label="Fibre doesn't always mean fibre all the way"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-5xl mx-auto mb-12 bg-white border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                An explainer &mdash; not a live check or a quote
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This guide explains how fibre broadband works. It isn&apos;t an
                availability check, a price or a speed guarantee. Which
                technologies reach you &mdash; and which Zoiko can offer &mdash;
                is decided at your exact property and can differ between
                neighbours. For a real result, check your address.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHAT &ldquo;FIBRE&rdquo; MEANS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              &ldquo;Fibre&rdquo; doesn&apos;t always mean fibre all the way
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The word &ldquo;fibre&rdquo; is used broadly. What really matters
              is how the final stretch to your property is carried &mdash;
              fibre, or copper.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIBRE_MEANING_CARDS.map((card) => {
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
        id="compare-fibre-types"
        aria-label="Full fibre, part fibre and SOGEA"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                FIBRE TYPES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Full fibre, part fibre and SOGEA
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The common UK options, in plain English. Which you can get depends
              on your exact address.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIBRE_OPTION_CARDS.map((card) => {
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
                      <strong className="font-bold text-[#0E2F52]">
                        {card.boldLead}
                      </strong>{" "}
                      {card.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                &ldquo;Fibre&rdquo; on a label can mean either
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                Some services are marketed as &ldquo;fibre&rdquo; when
                they&apos;re actually part fibre (FTTC/SOGEA). The honest
                difference is whether fibre runs{" "}
                <em className="italic">to your premises</em> (FTTP) or only{" "}
                <em className="italic">to the cabinet</em> (FTTC/SOGEA). We
                don&apos;t claim a specific type is available to you here
                &mdash; only a property check confirms it.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how-it-reaches-you"
        aria-label="The path to your home"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW IT REACHES YOU
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              The path to your home
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The same journey from the exchange &mdash; the difference is where
              fibre stops and copper takes over.
            </p>
          </div>

          <div className="space-y-5">
            <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs">
              <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-6 leading-snug">
                Full fibre (FTTP) &mdash; fibre all the way
              </h3>

              <div className="grid grid-cols-3 items-center gap-2 sm:gap-4 mb-5">
                <div className="flex flex-col items-center text-center">
                  <div className="w-9 h-9 rounded-full bg-[#EAF2FB] border border-[#B9CEE6] flex items-center justify-center mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0A3A66]" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">
                    Exchange
                  </span>
                </div>

                <div className="relative flex flex-col items-center text-center">
                  <span
                    className="hidden sm:block absolute top-4.5 -left-1/2 w-full h-1 bg-[#F5B82E] -z-0"
                    aria-hidden="true"
                  />
                  <div className="relative z-10 w-9 h-9 rounded-full bg-[#EAF2FB] border border-[#B9CEE6] flex items-center justify-center mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0A3A66]" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">
                    Cabinet
                  </span>
                </div>

                <div className="relative flex flex-col items-center text-center">
                  <span
                    className="hidden sm:block absolute top-4.5 -left-1/2 w-full h-1 bg-[#F5B82E] -z-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold text-[#B45309] mb-1">
                    fibre
                  </span>
                  <div className="relative z-10 w-9 h-9 rounded-xl bg-[#EAF2FB] border border-[#B9CEE6] flex items-center justify-center mb-2">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#0A3A66]" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">
                    Your home
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                Fibre (gold) runs from the exchange, past the cabinet, right
                into your home. No copper on the final stretch.
              </p>
            </div>

            <div className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 shadow-2xs">
              <h3 className="font-extrabold text-sm sm:text-base text-[#0E2F52] mb-6 leading-snug">
                Part fibre (FTTC / SOGEA) &mdash; copper for the last stretch
              </h3>

              <div className="grid grid-cols-3 items-center gap-2 sm:gap-4 mb-5">
                <div className="flex flex-col items-center text-center">
                  <div className="w-9 h-9 rounded-full bg-[#EAF2FB] border border-[#B9CEE6] flex items-center justify-center mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0A3A66]" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">
                    Exchange
                  </span>
                </div>

                <div className="relative flex flex-col items-center text-center">
                  <span
                    className="hidden sm:block absolute top-4.5 -left-1/2 w-full h-1 bg-[#F5B82E] -z-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold text-[#B45309] mb-1">
                    fibre
                  </span>
                  <div className="relative z-10 w-9 h-9 rounded-full bg-[#EAF2FB] border border-[#B9CEE6] flex items-center justify-center mb-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#0A3A66]" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">
                    Cabinet
                  </span>
                </div>

                <div className="relative flex flex-col items-center text-center">
                  <span
                    className="hidden sm:block absolute top-4.5 -left-1/2 w-full border-t-4 border-dotted border-slate-400 -z-0"
                    aria-hidden="true"
                  />
                  <span className="text-[11px] font-bold text-gray-500 mb-1">
                    copper
                  </span>
                  <div className="relative z-10 w-9 h-9 rounded-xl bg-[#EAF2FB] border border-[#B9CEE6] flex items-center justify-center mb-2">
                    <span className="w-2.5 h-2.5 rounded-xs bg-[#0A3A66]" />
                  </div>
                  <span className="text-xs font-medium text-gray-600">
                    Your home
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-600 leading-relaxed">
                Fibre (gold) reaches the cabinet; copper (grey) covers the last
                stretch to your home &mdash; so distance and line quality affect
                speed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="fibre-vs-wifi"
        aria-label="The line coming in isn't your Wi-Fi"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                FIBRE VS WI-FI
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              The line coming in isn&apos;t your Wi-Fi
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Two different things people often mix up. Your fibre type sets
              what arrives at the property; Wi-Fi is how it travels around your
              home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIBRE_VS_WIFI_CARDS.map((card) => {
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
        id="speeds"
        aria-label="What fibre type means for speed"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SPEEDS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What fibre type means for speed
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Technology sets the realistic ceiling; your real speed depends on
              more than the label.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIBRE_SPEED_CARDS.map((card) => {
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
        id="phone-and-safety"
        aria-label="Fibre, your phone and 999"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                PHONE &amp; SAFETY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Fibre, your phone and 999
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Moving to fibre often means a digital phone. A couple of safety
              points are worth knowing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FIBRE_PHONE_SAFETY_CARDS.map((card) => {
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
        aria-label="Which fibre can I actually get?"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-12 pb-6 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[#0A3A66]/35 border-l-4 border-l-[#0A3A66] rounded-2xl px-5 py-5 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <MapPin className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-2.5">
              <div>
                <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                  Which fibre can I actually get?
                </h2>
                <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed mt-1">
                  This guide explains the types. To see what&apos;s available at
                  your home or business &mdash; full fibre, part fibre, or
                  neither &mdash; check your exact address. Availability is
                  decided per property and can differ between neighbours.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/check-availability"
                  className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs px-4 py-2.5 rounded-xl transition-colors group"
                >
                  <span>Check Broadband Availability</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="/which-speed-do-i-need"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#F5F8FC] text-[#0E2F52] border border-gray-200 font-semibold text-xs px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>Which Speed Do I Need?</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Fibre, answered"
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
              Fibre, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    Check your address
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    The guide explains the types; only a property-level check
                    confirms what you can get. Nothing is ordered by checking.
                  </p>

                  <Link
                    href="/check-availability"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>What can I get?</span>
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
                  src="/Images/fibre/1.png"
                  alt="Close-up of illuminated blue optical fibre strands carrying data"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {FIBRE_FAQ_ITEMS.map((item) => {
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
        aria-label="Related guides"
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
              Related guides
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {FIBRE_RELATED_GUIDES.map((guide) => (
              <Link
                key={guide.title}
                href={guide.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {guide.title}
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
        aria-label="Know your fibre, then check your address"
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
                  UNDERSTAND, THEN CHECK
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-4">
                Know your fibre, then check your address
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Now you can tell full fibre from part fibre. To see what can
                actually be offered at your property &mdash; and an honest
                result if full fibre isn&apos;t there yet &mdash; check your
                exact address. Nothing here confirms availability or an order.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
                <Link
                  href="/check-availability"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
                >
                  <span>Check Broadband Availability</span>
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>

                <Link
                  href="#compare-fibre-types"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Back to fibre types</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                General guidance only &mdash; not a live check, a quote, or a
                speed guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
