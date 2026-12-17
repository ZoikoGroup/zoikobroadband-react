"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

const MONTHS = [
  { month: 1, discounted: true },
  { month: 2, discounted: true },
  { month: 3, discounted: true },
  { month: 4, discounted: true },
  { month: 5, discounted: true },
  { month: 6, discounted: true },
  { month: 7, discounted: false },
  { month: 8, discounted: false },
  { month: 9, discounted: false },
  { month: 10, discounted: false },
  { month: 11, discounted: false },
  { month: 12, discounted: false },
] as const;

const SUMMARY_STATS = [
  {
    value: "10.5×",
    description: "First-year access charges vs your monthly price",
  },
  {
    value: "12.5%",
    description: "Saved on first-year access charges vs 12 full months",
  },
  {
    value: "22.5×",
    description: "Total access charges over a 24-month contract",
  },
] as const;

export default function HowChristmasOfferWorksSection() {
  return (
    <section className="relative w-full bg-[#f8fbff] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className="relative overflow-hidden rounded-[28px] px-6 py-10 sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-14 lg:py-16"
          style={{
            background:
              "radial-gradient(circle at 92% 10%, rgba(245, 180, 60, 0.16) 0%, rgba(12, 48, 82, 0) 42%), linear-gradient(135deg, #0b2d4d 0%, #0e385e 52%, #134775 100%)",
          }}
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Tilted Christmas Tree Photo + Badge */}
            <div className="relative mx-auto w-full max-w-[440px] pb-8 pl-4 pt-2 lg:col-span-5 lg:mx-0 lg:pb-6 lg:pl-6">
              {/* Soft Sky Blue Decorative Circle Bottom Left */}
              <div
                className="pointer-events-none absolute bottom-1 left-0 z-20 h-16 w-16 rounded-full bg-[#9ec9e6] sm:h-20 sm:w-20"
                aria-hidden="true"
              />

              {/* Tilted Image Frame */}
              <div className="relative z-10 -rotate-2 overflow-hidden rounded-[26px] border-[5px] border-white/85 shadow-[0_24px_48px_-16px_rgba(4,18,32,0.55)]">
                <Image
                  src="/Images/christmas/9.jpg"
                  alt="Christmas tree decorated with red stockings and ornaments"
                  width={480}
                  height={440}
                  className="aspect-[1.08/1] w-full object-cover"
                />
              </div>

              {/* Floating Amber Offer Badge */}
              <div className="relative z-30 -mt-12 ml-auto mr-0 w-[72%] max-w-[260px] rotate-2 rounded-2xl bg-[#f5b43c] px-5 py-4 text-[#0c2640] shadow-[0_16px_30px_-8px_rgba(4,18,32,0.45)] sm:-mt-14 sm:-mr-4 sm:px-6">
                <p className="text-[26px] font-bold leading-none tracking-[-0.02em] sm:text-[30px]">
                  25% off
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#163654]">
                  Billing months 1 to 6
                </p>
              </div>
            </div>

            {/* Right Column: Copy, 12-Month Timeline, Stats & CTAs */}
            <div className="lg:col-span-7">
              <h2 className="text-[34px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[42px] lg:text-[46px]">
                How the <span className="text-[#f5b43c]">Christmas</span>
                <br />
                <span className="text-[#f5b43c]">offer</span> works
              </h2>

              <p className="mt-4 max-w-[560px] text-sm leading-[1.6] text-[#c3d6e8] sm:text-[15px]">
                The discount applies to your first six monthly broadband access
                charges only. From billing month 7, the standard broadband
                access price applies for the rest of your contract.
              </p>

              {/* Months 1-12 Row */}
              <div className="mt-6 flex flex-wrap gap-2">
                {MONTHS.map((item) => (
                  <div
                    key={item.month}
                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold sm:h-10 sm:w-10 ${
                      item.discounted
                        ? "bg-[#f5b43c] text-[#0c2640] shadow-[0_6px_14px_-4px_rgba(245,180,60,0.45)]"
                        : "border border-white/10 bg-[#234d73] text-[#c3d6e8]"
                    }`}
                  >
                    {item.month}
                  </div>
                ))}
              </div>

              {/* Legend */}
              <div className="mt-3.5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#c3d6e8]">
                <div className="inline-flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-sm bg-[#f5b43c]"
                    aria-hidden="true"
                  />
                  <span>Months 1–6: 75% of standard price</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-sm bg-[#3a658c]"
                    aria-hidden="true"
                  />
                  <span>Month 7 onward: standard price</span>
                </div>
              </div>

              {/* 3 Stat Cards */}
              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                {SUMMARY_STATS.map((stat) => (
                  <div
                    key={stat.value}
                    className="rounded-2xl border border-white/10 bg-[#1b466d]/80 px-4 py-4 backdrop-blur-sm"
                  >
                    <p className="text-[22px] font-bold leading-none text-white sm:text-[24px]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm leading-[1.45] text-[#b9cfe3]">
                      {stat.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* Fine Print */}
              <p className="mt-4 max-w-[580px] text-sm leading-[1.55] text-[#9fb8cf]">
                Excludes scheduled price rises and fees. Not a recurring annual
                subscription, annual prepayment or 25% annual discount.
              </p>

              {/* CTA Row */}
              <div className="mt-6 flex flex-wrap items-center gap-6">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5b43c] px-6 py-3 text-sm font-semibold text-[#0c2640] shadow-[0_10px_24px_-6px_rgba(245,180,60,0.55)] transition hover:bg-[#e8a62d]"
                >
                  Check availability
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 border-b border-white/75 pb-0.5 text-sm font-semibold text-white transition hover:border-white"
                >
                  Read offer terms
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
