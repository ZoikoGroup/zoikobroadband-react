"use client";

import Image from "next/image";
import { Home, Rocket, Wifi, Zap } from "lucide-react";

const PLANS = [
  {
    title: "Entry / Value",
    badge: "Part fibre (SOGEA) or verified entry tier",
    description: "Everyday browsing, email and HD streaming for smaller homes.",
    image: "/Images/christmas/2.png",
    alt: "Modern living room sofa for Entry / Value broadband",
    icon: Wifi,
    iconBg: "bg-[#f5b43c]",
    iconColor: "text-[#0d2740]",
  },
  {
    title: "Everyday Fibre",
    badge: "Full or part fibre, by address",
    description: "Streaming, video calls and home working for most households.",
    image: "/Images/christmas/3.png",
    alt: "Person using a laptop for Everyday Fibre broadband",
    icon: Home,
    iconBg: "bg-[#1a5586]",
    iconColor: "text-white",
  },
  {
    title: "High Demand",
    badge: "Full fibre (FTTP), where available",
    description:
      "Busy homes with lots of devices, 4K streaming and large uploads.",
    image: "/Images/christmas/4.png",
    alt: "Smart TV streaming apps for High Demand broadband",
    icon: Zap,
    iconBg: "bg-[#f5b43c]",
    iconColor: "text-[#0d2740]",
  },
  {
    title: "Gigabit / Premium",
    badge: "Full fibre (FTTP), where available",
    description: "The most headroom for heavy users and connected homes.",
    image: "/Images/christmas/5.png",
    alt: "Smart home security camera and mobile app for Gigabit / Premium broadband",
    icon: Rocket,
    iconBg: "bg-[#1a5586]",
    iconColor: "text-white",
  },
] as const;

export default function BroadbandPlansSection() {
  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
      {/* Decorative Diagonal Dark Blue Ribbon Behind Cards */}
      <div
        className="pointer-events-none absolute -left-[5%] top-[62%] z-0 h-20 w-[110%] -rotate-[5deg] bg-[#1b5485] sm:h-24 lg:top-[58%] lg:h-[112px]"
        aria-hidden="true"
      />

      {/* Decorative Floating Shapes */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-12 hidden text-[#144771] md:block"
      >
        <path
          d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
          fill="currentColor"
        />
      </svg>

      <svg
        width="42"
        height="14"
        viewBox="0 0 42 14"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-32 hidden text-[#f6bf4d] md:block"
      >
        <path
          d="M2 10C6 3 11 3 15 8C19 13 24 13 28 8C32 3 37 3 40 9"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[13%] top-16 hidden text-[#f5b43c] md:block"
      >
        <path
          d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
          fill="currentColor"
        />
      </svg>

      <svg
        width="44"
        height="14"
        viewBox="0 0 44 14"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-36 hidden text-[#2f7bb8] md:block"
      >
        <path
          d="M2 10C6 3 11 3 15 8C19 13 24 13 28 8C32 3 37 3 42 9"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Heading Area */}
        <div className="mx-auto max-w-[680px] text-center">
          <h2 className="text-[36px] font-bold leading-[1.16] tracking-[-0.025em] text-[#0c2640] sm:text-[46px] lg:text-[52px]">
            Which broadband{" "}
            <span className="relative inline-block text-[#1b5485]">
              <span className="relative z-10">fits</span>
              <span
                className="absolute bottom-1 left-0 right-0 z-0 h-2.5 rounded-full bg-[#f7d894]"
                aria-hidden="true"
              />
            </span>{" "}
            your home?
          </h2>

          <p className="mx-auto mt-5 max-w-[580px] text-sm leading-[1.65] text-[#55697e] sm:text-[15px]">
            Four plans, from everyday browsing to the most headroom for
            connected homes. Your available speed and access technology are
            confirmed for your address.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.title}
                className="flex flex-col items-center rounded-[999px] bg-white px-6 pb-12 pt-9 text-center shadow-[0_24px_50px_-20px_rgba(12,38,64,0.14)]"
              >
                {/* Circular Image Container + Floating Icon Badge */}
                <div className="relative mb-9 h-[140px] w-[140px] shrink-0">
                  <div className="h-full w-full overflow-hidden rounded-full ring-4 ring-[#f2f6fa]">
                    <Image
                      src={plan.image}
                      alt={plan.alt}
                      width={140}
                      height={140}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div
                    className={`absolute -bottom-5 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl shadow-[0_10px_20px_-6px_rgba(12,38,64,0.28)] ${plan.iconBg} ${plan.iconColor}`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[20px] font-bold leading-snug text-[#0d2740]">
                  {plan.title}
                </h3>

                {/* Pill Badge */}
                <span className="mt-3.5 inline-flex max-w-full items-center justify-center rounded-full bg-[#e6f1fc] px-3.5 py-1.5 text-sm font-semibold leading-tight text-[#144771]">
                  {plan.badge}
                </span>

                {/* Description */}
                <p className="mt-4 max-w-[230px] text-sm leading-[1.6] text-[#5c7084]">
                  {plan.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
