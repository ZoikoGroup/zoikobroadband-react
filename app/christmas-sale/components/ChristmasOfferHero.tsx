"use client";

import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  FileText,
  Gift,
  Home,
  MapPin,
} from "lucide-react";

const BANNER_META = [
  { label: "Residential contracts", icon: Home },
  { label: "Postcode-specific eligibility", icon: MapPin },
  { label: "Until 10 Jan 2027, 23:59", icon: Calendar },
] as const;

const OFFER_STATS = [
  {
    value: "25%",
    description: "off monthly broadband access charges",
  },
  {
    value: "6",
    description: "months discounted, standard price from month 7",
  },
  {
    value: "12 / 24",
    description: "month eligible residential contracts",
  },
  {
    value: "£30",
    description: "max activation waiver, cost-approved only",
  },
] as const;

export default function ChristmasOfferHero() {
  return (
    <section
      className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-20"
      style={{
        background:
          "radial-gradient(circle at 8% 12%, #dff1fb 0%, rgba(223,241,251,0) 42%), radial-gradient(circle at 52% 0%, #fff6d6 0%, rgba(255,246,214,0) 40%), radial-gradient(circle at 92% 68%, #f8ede0 0%, rgba(248,237,224,0) 38%), #f7fafd",
      }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Main Hero Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column */}
          <div className="lg:col-span-6">
            {/* Top Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9e7f2] bg-white/80 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
              <span
                className="h-2 w-2 rounded-full bg-[#f5b642]"
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-[#133452]">
                Christmas offer &middot; ends 10 January 2027
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[40px] font-bold leading-[1.12] tracking-[-0.025em] text-[#0f2d4a] sm:text-[52px] lg:text-[54px]">
              <span className="block">Home broadband</span>
              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-2">
                <span>with</span>
                <span className="relative inline-block -rotate-2 rounded-2xl bg-[#164b75] px-4 py-1 text-white shadow-md">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-2 top-1/2 -translate-y-1/2 text-[#f7be4f]"
                  >
                    <path
                      d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                      fill="currentColor"
                    />
                  </svg>
                  25% off
                </span>
                <span>your</span>
              </span>
              <span className="block">first six months</span>
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-[460px] text-[15px] leading-[1.65] text-[#4b5f73]">
              <span className="font-semibold text-[#133452]">
                Zoiko Broadband UK for your home.
              </span>{" "}
              <span className="font-semibold text-[#133452]">
                25% off the first six monthly broadband access charges
              </span>{" "}
              on selected eligible 12- or 24-month residential contracts.
              Standard price applies from billing month 7.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full bg-[#f7bd4b] px-6 py-3 text-sm font-semibold text-[#102a43] shadow-[0_8px_20px_-6px_rgba(247,189,75,0.65)] transition hover:bg-[#f2b235]"
              >
                Check availability
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-1.5 border-b border-[#133452]/50 pb-0.5 text-sm font-semibold text-[#133452] transition hover:border-[#133452]"
              >
                Compare plans
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Feature Pills */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5edf4] bg-white/90 px-3.5 py-2 text-sm font-medium text-[#2c435a] shadow-sm">
                <MapPin className="h-4 w-4 text-[#164b75]" aria-hidden="true" />
                <span>Speed confirmed for your address</span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e5edf4] bg-white/90 px-3.5 py-2 text-sm font-medium text-[#2c435a] shadow-sm">
                <FileText
                  className="h-4 w-4 text-[#164b75]"
                  aria-hidden="true"
                />
                <span>All costs shown before you order</span>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="relative mx-auto w-full max-w-[560px] pb-16 pt-10 lg:col-span-6 lg:mx-0 lg:ml-auto lg:pb-12">
            {/* Decorative Squiggle Top Left */}
            <svg
              width="38"
              height="12"
              viewBox="0 0 38 12"
              fill="none"
              aria-hidden="true"
              className="absolute left-4 top-6 z-20 text-[#9c3f63] sm:left-8"
            >
              <path
                d="M1 8C5 2 9 2 13 6C17 10 21 10 25 6C29 2 33 2 37 8"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            {/* Decorative Sparkle Top Center */}
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              className="absolute left-[40%] top-1 z-20 text-[#133452]"
            >
              <path
                d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
                fill="currentColor"
              />
            </svg>

            {/* Decorative Gold Half-Circle Behind Top Right */}
            <div
              className="pointer-events-none absolute right-6 top-0 z-0 h-28 w-44 rounded-t-full bg-[#f3b943]"
              aria-hidden="true"
            />

            {/* Decorative Navy Circle Overlapping Top Right */}
            <div
              className="pointer-events-none absolute right-0 top-6 z-20 h-14 w-14 rounded-full bg-[#164b75] sm:h-16 sm:w-16"
              aria-hidden="true"
            />

            {/* Thin Decorative Arc Around Bottom Left Card */}
            <svg
              viewBox="0 0 420 220"
              fill="none"
              aria-hidden="true"
              className="pointer-events-none absolute -left-8 bottom-0 z-0 w-[85%] text-[#b9c8d6]"
            >
              <path
                d="M28 18C-10 92 24 198 152 204C272 210 368 152 406 86"
                stroke="currentColor"
                strokeWidth="1.2"
              />
            </svg>

            {/* Main Photo */}
            <div className="relative z-10 overflow-hidden rounded-[28px]">
              <Image
                src="/Images/christmas/1.png"
                alt="Happy household members using Zoiko Broadband UK at home"
                width={640}
                height={480}
                className="h-auto w-full object-cover"
                priority
              />
            </div>

            {/* Floating Promo Card */}
            <div className="relative z-30 -mt-16 ml-2 w-[82%] max-w-[330px] -rotate-3 rounded-2xl border border-[#ece6d6] bg-gradient-to-br from-[#ffffff] via-[#fdfbf6] to-[#f6e5bd] p-5 shadow-[0_20px_40px_-15px_rgba(15,45,74,0.18)] sm:-mt-24 sm:ml-0 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center">
                  <span className="h-3.5 w-3.5 rounded-full bg-[#164b75]" />
                  <span className="-ml-1.5 h-3.5 w-3.5 rounded-full bg-[#f5b942]" />
                </div>
                <span className="text-sm font-medium text-[#5c6f82]">
                  Zoiko Broadband UK
                </span>
              </div>

              <div className="mt-4">
                <p className="font-bold italic leading-none text-[#124872]">
                  <span className="text-[42px] sm:text-[48px]">25%</span>{" "}
                  <span className="text-[28px] sm:text-[32px]">off</span>
                </p>
                <p className="mt-2 text-sm font-semibold text-[#132f4c]">
                  First 6 monthly access charges
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between text-sm font-medium text-[#2f4860]">
                <span>12 or 24 months</span>
                <span className="text-[#132f4c]">Ends 10/01/27</span>
              </div>
            </div>

            {/* Countdown Circle Badge */}
            <div className="absolute bottom-14 right-2 z-30 flex h-[92px] w-[92px] flex-col items-center justify-center rounded-full bg-white text-center shadow-[0_14px_30px_-8px_rgba(15,45,74,0.2)] sm:bottom-10 sm:right-6">
              <span className="text-[22px] font-bold leading-none text-[#0f2d4a]">
                25
              </span>
              <span className="mt-1 px-2 text-sm leading-[1.15] text-[#4b5f73]">
                days left
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Glance Banner */}
        <div className="relative mt-14 sm:mt-16">
          {/* Top Center Dark Navy Tab */}
          <div
            className="mx-auto h-7 w-28 rounded-t-[28px] bg-[#0d2740]"
            aria-hidden="true"
          />

          {/* Main Dark Blue Bar */}
          <div className="relative rounded-[24px] bg-[#164d79] px-5 pb-6 pt-5 shadow-[0_20px_45px_-20px_rgba(13,39,64,0.55)] sm:px-7">
            {/* Banner Header Row */}
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-[#f7bd4b]">
                  <Gift className="h-4 w-4" aria-hidden="true" />
                </span>
                <h2 className="text-base font-semibold text-white">
                  Christmas offer at a glance
                </h2>
                <span
                  className="ml-2 hidden h-px w-20 bg-[#f7bd4b]/40 xl:inline-block"
                  aria-hidden="true"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/90">
                {BANNER_META.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2"
                    >
                      <Icon
                        className="h-4 w-4 text-[#d8e8f5]"
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* White Stat Cards Row */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {OFFER_STATS.map((stat) => (
                <div
                  key={stat.value}
                  className="flex items-center gap-3.5 rounded-2xl bg-white px-5 py-4 shadow-[0_10px_25px_-12px_rgba(15,45,74,0.18)]"
                >
                  <span className="shrink-0 text-[22px] font-bold leading-none text-[#164b75]">
                    {stat.value}
                  </span>
                  <span className="text-sm leading-snug text-[#4b5f73]">
                    {stat.description}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
