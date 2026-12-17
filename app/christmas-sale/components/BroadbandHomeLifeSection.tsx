"use client";

import Image from "next/image";
import {
  Check,
  MapPin,
  Monitor,
  MonitorSmartphone,
  Upload,
  Video,
} from "lucide-react";

const FEATURES = [
  {
    title: "HD and 4K streaming",
    description:
      "HD streaming on Entry / Value, up to 4K streaming for busy homes on High Demand.",
    icon: Monitor,
  },
  {
    title: "Video calls and home working",
    description:
      "Everyday Fibre is built for most households that work and call from home.",
    icon: Video,
  },
  {
    title: "Lots of devices and large uploads",
    description:
      "High Demand and Gigabit / Premium run on full fibre (FTTP), where available.",
    icon: Upload,
  },
  {
    title: "Heavy users and connected homes",
    description: "Gigabit / Premium gives the most headroom of the four plans.",
    icon: MonitorSmartphone,
  },
] as const;

export default function BroadbandHomeLifeSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8fbff] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-5">
            {/* Top Badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#dce8f3] bg-[#eaf3fb] px-3.5 py-1.5">
              <span
                className="h-2 w-2 rounded-full bg-[#f59e0b]"
                aria-hidden="true"
              />
              <span className="text-[13px] font-medium text-[#164b75]">
                Made for home life
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-[36px] font-bold leading-[1.1] tracking-[-0.025em] text-[#0c2640] sm:text-[42px] lg:text-[44px]">
              Broadband for <span className="text-[#f5b43c]">everything</span>{" "}
              your home does online
            </h2>

            {/* Feature Cards */}
            <div className="mt-7 flex flex-col gap-3.5">
              {FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-start gap-4 rounded-2xl border border-[#eef3f8] bg-white px-5 py-4 shadow-[0_8px_24px_-14px_rgba(12,38,64,0.1)]"
                  >
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf4fb] text-[#1a5586]">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-[14px] font-bold leading-snug text-[#0c2640]">
                        {feature.title}
                      </h3>
                      <p className="mt-0.5 text-[12.5px] leading-[1.55] text-[#5c7084]">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column Collage */}
          <div className="relative mx-auto w-full max-w-[590px] lg:col-span-7 lg:mx-0 lg:ml-auto">
            <div className="relative h-[470px] w-full sm:h-[540px]">
              {/* Soft Background Rounded Rect */}
              <div
                className="pointer-events-none absolute bottom-[48px] left-[7%] right-[4%] top-[44px] z-0 rounded-[40px] bg-[#edf4fb]"
                aria-hidden="true"
              />

              {/* Yellow Squiggle Top Center */}
              <svg
                width="36"
                height="12"
                viewBox="0 0 38 12"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute left-[28%] top-[10px] z-20 text-[#f5b43c]"
              >
                <path
                  d="M1 8C5 2 9 2 13 6C17 10 21 10 25 6C29 2 33 2 37 8"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>

              {/* Main Large Arch Image */}
              <div className="absolute right-[7%] top-[18px] z-10 w-[64%] overflow-hidden rounded-b-[28px] rounded-t-full border-[6px] border-white shadow-[0_24px_50px_-20px_rgba(12,38,64,0.16)] sm:w-[62%]">
                <Image
                  src="/Images/christmas/6.png"
                  alt="Bright modern living room with yellow armchair"
                  width={480}
                  height={480}
                  className="aspect-[1/1.02] w-full object-cover"
                />
              </div>

              {/* Floating Badge: Speed confirmed */}
              <div className="absolute right-[2%] top-[44px] z-30 flex items-center gap-3 rounded-2xl border border-[#f0f4f8] bg-white px-4 py-2.5 shadow-[0_14px_30px_-10px_rgba(12,38,64,0.15)]">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5b43c] text-[#0c2640]">
                  <Check
                    className="h-3.5 w-3.5 stroke-[2.5]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-[#0c2640]">
                    Speed confirmed
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-[#5c7084]">
                    for your address
                  </p>
                </div>
              </div>

              {/* Floating Badge: Full or part fibre */}
              <div className="absolute left-[1%] top-[108px] z-30 flex items-center gap-3 rounded-2xl border border-[#f0f4f8] bg-white px-4 py-2.5 shadow-[0_14px_30px_-10px_rgba(12,38,64,0.15)] sm:top-[122px]">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f5b43c] text-[#0c2640]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[12px] font-bold leading-tight text-[#0c2640]">
                    Full or part fibre
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-[#5c7084]">
                    depending on your address
                  </p>
                </div>
              </div>

              {/* Dark Blue Half-Circle Bottom Center */}
              <div
                className="pointer-events-none absolute bottom-[48px] left-[13%] z-10 h-[110px] w-[200px] rounded-t-full bg-[#154c79] sm:h-[126px] sm:w-[232px]"
                aria-hidden="true"
              />

              {/* Yellow Pill overlapping flat bottom edge of half-circle */}
              <div
                className="pointer-events-none absolute bottom-[29px] left-[22%] z-20 h-[38px] w-[96px] rounded-full bg-gradient-to-b from-[#f8c44c] to-[#f0a422] shadow-[0_10px_20px_-6px_rgba(245,180,60,0.55)] sm:h-[40px] sm:w-[104px]"
                aria-hidden="true"
              />

              {/* Bottom Left Gaming Image */}
              <div className="absolute left-0 top-[200px] z-20 w-[33%] overflow-hidden rounded-[26px] border-[6px] border-white shadow-[0_20px_40px_-14px_rgba(12,38,64,0.2)] sm:top-[218px] sm:w-[32%]">
                <Image
                  src="/Images/christmas/7.png"
                  alt="Gamer playing online on multiple monitors"
                  width={260}
                  height={260}
                  className="aspect-[1/1.05] w-full object-cover"
                />
              </div>

              {/* Bottom Right Laptop Coding Image */}
              <div className="absolute bottom-[18px] right-[4%] z-20 w-[40%] sm:w-[38%]">
                {/* Small Navy Sparkle overlapping top-right corner */}
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1.5 top-2 z-30 text-[#154c79]"
                >
                  <path
                    d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
                    fill="currentColor"
                  />
                </svg>

                <div className="overflow-hidden rounded-[26px] border-[6px] border-white shadow-[0_20px_40px_-14px_rgba(12,38,64,0.2)]">
                  <Image
                    src="/Images/christmas/8.png"
                    alt="Laptop open on desk for home working"
                    width={300}
                    height={210}
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
