"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  BarChart2,
  Clock,
  FileText,
  Info,
  Layers,
  ListFilter,
  Mail,
  MapPin,
  Minus,
  ShieldCheck,
  User,
  Wifi,
} from "lucide-react";

interface SpeedBasicCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SpeedFigureCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: React.ReactNode;
}

interface FeelFactorCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SpeedVariationCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SpeedNeedCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface TestingTipCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

interface SpeedFaqItem {
  readonly id: string;
  readonly question: string;
  readonly answer: string;
}

interface RelatedSpeedGuideItem {
  readonly title: string;
  readonly href: string;
}

const SPEED_BASIC_CARDS: readonly SpeedBasicCardItem[] = [
  {
    id: "mbps-megabits-per-second",
    icon: BarChart2,
    title: "Mbps = megabits per second",
    description:
      "It\u2019s the data rate of your connection. A higher number means more data can flow at once \u2014 useful when several people or devices are online together.",
  },
  {
    id: "mbps-isnt-mb-per-s",
    icon: ListFilter,
    title: "Mbps isn\u2019t MB/s",
    description:
      "Files are often shown in megabytes (MB). There are 8 bits in a byte, so a 80 Mbps connection downloads at roughly 10 MB/s at best \u2014 before real-world overheads.",
  },
  {
    id: "a-rate-not-a-guarantee",
    icon: ShieldCheck,
    title: "A rate, not a guarantee",
    description:
      "A speed figure describes capacity, not a promise for every device at every moment. What you see also depends on Wi-Fi, devices and the wider internet.",
  },
] as const;

const SPEED_FIGURE_CARDS: readonly SpeedFigureCardItem[] = [
  {
    id: "1-advertised-average",
    icon: BarChart2,
    title: "1 \u00b7 Advertised average",
    description: (
      <>
        A headline figure based on what many customers get at a busy time.
        It&apos;s a general guide for a product &mdash;{" "}
        <strong className="font-bold text-[#0E2F52]">not</strong> a personal
        guarantee for your home.
      </>
    ),
  },
  {
    id: "2-address-estimate",
    icon: MapPin,
    title: "2 \u00b7 Address estimate",
    description:
      "A range estimated for your specific property when you check availability. It\u2019s source-backed, but still an estimate \u2014 not a promise.",
  },
  {
    id: "3-minimum-guaranteed",
    icon: FileText,
    title: "3 \u00b7 Minimum guaranteed",
    description:
      "Where it applies, a minimum download speed recorded in your contract, with rights if it isn\u2019t met. It\u2019s defined by your service terms \u2014 not stated here.",
  },
] as const;

const FEEL_FACTOR_CARDS: readonly FeelFactorCardItem[] = [
  {
    id: "download",
    icon: ArrowDown,
    title: "Download",
    description:
      "Data coming to you \u2014 streaming, browsing, downloads, most video. Usually the biggest number, and what headline speeds focus on.",
  },
  {
    id: "upload",
    icon: ArrowUp,
    title: "Upload",
    description:
      "Data you send \u2014 video calls, posting, backups, gaming. Full fibre often gives much better upload than copper-based services.",
  },
  {
    id: "latency-ping",
    icon: Clock,
    title: "Latency (ping)",
    description:
      "How quickly the connection responds. Low latency matters for video calls and gaming \u2014 more than a big download number alone.",
  },
] as const;

const SPEED_VARIATION_CARDS: readonly SpeedVariationCardItem[] = [
  {
    id: "wi-fi",
    icon: Wifi,
    title: "Wi-Fi",
    description:
      "Walls, distance and interference reduce wireless speed. A back-room device can be far slower than the line \u2014 even on full fibre. A wired test shows the line more fairly.",
  },
  {
    id: "your-devices",
    icon: Layers,
    title: "Your devices",
    description:
      "An old phone, laptop or router can\u2019t always use a fast line fully. The slowest link in the chain sets what that device sees.",
  },
  {
    id: "how-many-are-online",
    icon: Activity,
    title: "How many are online",
    description:
      "Shared between several people and devices at once, a connection does more work. More capacity (Mbps) helps a busy household stay smooth.",
  },
] as const;

const SPEED_NEED_CARDS: readonly SpeedNeedCardItem[] = [
  {
    id: "a-little-goes-a-long-way",
    icon: User,
    title: "A little goes a long way",
    description:
      "For one or two people browsing, email and standard streaming, modest speeds are usually fine. Bigger numbers help most when lots happens at once.",
  },
  {
    id: "busy-households",
    icon: Layers,
    title: "Busy households",
    description:
      "Several people streaming in HD/4K, video calling and gaming at the same time benefit from more capacity \u2014 and from good upload and low latency, not just download.",
  },
  {
    id: "match-it-to-your-use",
    icon: Mail,
    title: "Match it to your use",
    description:
      "Think about the busiest moment in your home, not the average. Our \u201cWhich Speed Do I Need?\u201d guide helps \u2014 we won\u2019t push a tier you don\u2019t need.",
  },
] as const;

const TESTING_TIP_CARDS: readonly TestingTipCardItem[] = [
  {
    id: "test-wired-if-you-can",
    icon: Minus,
    title: "Test wired if you can",
    description:
      "Plug a device straight into the router with a cable to see the line itself. Wi-Fi tests measure your wireless, which is usually slower.",
  },
  {
    id: "pause-other-devices",
    icon: Layers,
    title: "Pause other devices",
    description:
      "Other streaming, downloads and devices share the connection and lower your result. Test when little else is using it for a fairer figure.",
  },
  {
    id: "test-a-few-times",
    icon: Clock,
    title: "Test a few times",
    description:
      "Try at different times of day and take a few readings. One low result isn\u2019t proof of a fault \u2014 if speeds seem wrong, our troubleshooting guide helps.",
  },
] as const;

const SPEED_FAQ_ITEMS: readonly SpeedFaqItem[] = [
  {
    id: "what-does-up-to-67-mbps-or-average-speed-mean",
    question:
      "What does \u201cup to 67 Mbps\u201d or an \u201caverage speed\u201d mean?",
    answer:
      "An advertised average is a general figure many customers get at a busy time \u2014 not a personal guarantee or a Wi-Fi promise. Your estimated range comes from an address check, and any minimum guaranteed speed is set in your contract.",
  },
  {
    id: "what-speed-will-i-actually-get-at-my-address",
    question: "What speed will I actually get at my address?",
    answer:
      "Checking your address provides an estimated speed range for your property based on available network technology and line factors, while your confirmed figure is given before you order.",
  },
  {
    id: "do-upload-and-latency-matter-or-just-download",
    question: "Do upload and latency matter, or just download?",
    answer:
      "All three shape how a connection feels. Download covers receiving data, upload matters for sending data (such as video calls, backups and posting), and latency affects responsiveness in real-time use.",
  },
  {
    id: "should-i-just-buy-the-biggest-mbps-number",
    question: "Should I just buy the biggest Mbps number?",
    answer:
      "Not necessarily. A higher speed helps most when multiple people or devices are active at once or transferring large files, while smaller households with lighter usage often find modest speeds sufficient.",
  },
  {
    id: "my-speed-test-is-slow-is-my-line-faulty",
    question: "My speed test is slow \u2014 is my line faulty?",
    answer:
      "Not necessarily. Wireless interference, distance from the router, device limits, background activity or time of day can lower a speed test result even when the line itself is working normally.",
  },
  {
    id: "is-mbps-the-same-as-mb-per-second",
    question: "Is Mbps the same as MB per second?",
    answer:
      "No. Mbps stands for megabits per second, whereas MB/s stands for megabytes per second. Because 8 bits make up 1 byte, 80 Mbps equals roughly 10 MB/s at best before network overheads.",
  },
] as const;

const RELATED_SPEED_GUIDES: readonly RelatedSpeedGuideItem[] = [
  { title: "Fibre Explained", href: "/fibre-explained" },
  { title: "Which Speed Do I Need?", href: "/which-speed-do-i-need" },
  { title: "Improve Your Wi-Fi", href: "/change-wi-fi-channel" },
  { title: "Broadband Troubleshooting", href: "/help-broadband-troubleshooting" },
  { title: "Check Broadband Availability", href: "/check-availability" },
  { title: "Customer FAQs", href: "/help-centre-faqs" },
] as const;

export default function BroadbandSpeedGuideSections() {
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    "what-does-up-to-67-mbps-or-average-speed-mean",
  );

  const handleToggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <nav
        aria-label="Broadband speed guide sections"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden border-b border-gray-200/80"
      >
        <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-start sm:justify-center gap-6 sm:gap-9 lg:gap-12 overflow-x-auto py-4 no-scrollbar">
            <Link
              href="#speed-basics"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Speed basics
            </Link>
            <Link
              href="#understand-speed-figures"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Kinds of speed figure
            </Link>
            <Link
              href="#download-upload-latency"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Download, upload, latency
            </Link>
            <Link
              href="#why-real-speed-varies"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Why real speed varies
            </Link>
            <Link
              href="#how-much-you-need"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              How much you need
            </Link>
            <Link
              href="#testing-properly"
              className="text-xs sm:text-[13px] font-semibold text-gray-600 hover:text-[#0E2F52] whitespace-nowrap transition-colors shrink-0"
            >
              Testing properly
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
        id="speed-basics"
        aria-label="What Mbps actually measures"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden pt-10 pb-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="max-w-5xl mx-auto mb-12 bg-[#FFFFFF] border border-[#F5D061] border-l-4 border-l-[#F5B82E] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
            <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#B45309] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2.2]" />
            </div>

            <div className="space-y-1">
              <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                An explainer &mdash; not a live speed test or a guarantee
              </h2>

              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                This guide explains how broadband speed works. It isn&apos;t a
                live speed test, a diagnosis of your line, or a guaranteed
                speed. Any figure on a checker is an estimate; your confirmed
                and any minimum guaranteed speed come with your order. Real
                speeds depend on the technology, your wiring, your Wi-Fi and how
                many devices are in use.
              </p>
            </div>
          </div>

          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                SPEED BASICS
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              What &ldquo;Mbps&rdquo; actually measures
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              Mbps is a rate of data &mdash; how much can flow per second
              &mdash; not a promise of what every device will see.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPEED_BASIC_CARDS.map((card) => {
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
        id="understand-speed-figures"
        aria-label="Four different speeds — and what each means"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                KINDS OF SPEED FIGURE
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Four different &ldquo;speeds&rdquo; &mdash; and what each means
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              People use &ldquo;speed&rdquo; for several different things.
              Telling them apart helps you read any number honestly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPEED_FIGURE_CARDS.map((card) => {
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

          <div className="mt-6 bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                Don&apos;t compare across the four
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                An advertised average, an address estimate, a contract minimum
                and a one-off test measure different things. A lower test result
                doesn&apos;t necessarily mean your line is faulty &mdash; it
                often reflects Wi-Fi or device limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="download-upload-latency"
        aria-label="Three things that shape how it feels"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                DOWNLOAD, UPLOAD, LATENCY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Three things that shape how it feels
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              &ldquo;Fast&rdquo; isn&apos;t one number. These three together
              decide how good your connection feels in real use.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEEL_FACTOR_CARDS.map((card) => {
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
        id="why-real-speed-varies"
        aria-label="Why your speed can differ from the number"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                WHY REAL SPEED VARIES
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              Why your speed can differ from the number
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              The figure describes the line coming in. What you experience
              depends on a few things inside and outside your home.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPEED_VARIATION_CARDS.map((card) => {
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
        id="how-much-you-need"
        aria-label="How much speed is enough?"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                HOW MUCH YOU NEED
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How much speed is enough?
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              More isn&apos;t always better value &mdash; it depends on how many
              people and devices use it, and for what. This is general guidance,
              not a recommendation of a specific plan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SPEED_NEED_CARDS.map((card) => {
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
        id="testing-properly"
        aria-label="How to test your speed fairly"
        className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-14 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                TESTING PROPERLY
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-2.5 leading-tight">
              How to test your speed fairly
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
              A quick test can mislead. A few steps make the result far more
              meaningful.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTING_TIP_CARDS.map((card) => {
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

          <div className="mt-6 bg-white border border-gray-200/90 rounded-2xl px-5 py-4 sm:px-6 flex items-start gap-4 shadow-2xs">
            <div className="w-9 h-9 rounded-xl bg-[#EEF4FA] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
              <Info className="w-4.5 h-4.5 stroke-[2]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
                A slow Wi-Fi test isn&apos;t always a line fault
              </h3>
              <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
                If a wireless test is slow, it often reflects Wi-Fi or device
                limits rather than the broadband line. Try a wired test first.
                If you think there&apos;s a genuine fault, our Broadband
                Troubleshooting guide walks you through it safely.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="faqs"
        aria-label="Speed, answered"
        className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
              Speed, answered
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="relative bg-gradient-to-br from-[#0E3A63] via-[#0B2D4E] to-[#08223C] text-white rounded-3xl p-7 sm:p-8 overflow-hidden shadow-md">
                <div className="relative z-10">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-3 leading-snug">
                    How much do I need?
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-6">
                    Match speed to your busiest moment, not the average. Our
                    guide helps you choose without over-buying.
                  </p>

                  <Link
                    href="/which-speed-do-i-need"
                    className="inline-flex items-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-5 py-3.5 rounded-xl transition-colors shadow-sm group"
                  >
                    <span>Which Speed Do I Need?</span>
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
                  src="/Images/speed/1.png"
                  alt="Glowing wireless Wi-Fi icon inside a digital network interface"
                  fill
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-3.5">
              {SPEED_FAQ_ITEMS.map((item) => {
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
            {RELATED_SPEED_GUIDES.map((guide) => (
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
        aria-label="Know your speed, then check your address"
        className="w-full bg-white text-white font-sans antialiased overflow-x-hidden pt-10 pb-20 px-4 sm:px-6 lg:px-8"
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
                Know your speed, then check your address
              </h2>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mb-7">
                Now you can read any speed figure honestly. For an estimate at
                your property &mdash; and your confirmed figure before you order
                &mdash; check your exact address. Nothing here is a live test, a
                quote or a guarantee.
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
                  href="#understand-speed-figures"
                  className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Back to speed figures</span>
                </Link>
              </div>

              <p className="text-[11px] text-slate-300/85">
                General guidance only &mdash; not a live test, a quote, or a
                speed guarantee.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
