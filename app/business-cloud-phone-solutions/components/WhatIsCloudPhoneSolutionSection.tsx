import React from "react";
import { Wifi, Smartphone, Tag } from "lucide-react";

interface CloudPhoneBenefitCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const CLOUD_PHONE_BENEFIT_CARDS: readonly CloudPhoneBenefitCard[] = [
  {
    id: "runs-over-the-internet",
    icon: Wifi,
    title: "Runs over the internet",
    description:
      "Calls travel over your broadband, so call quality and availability depend on your connection and power.",
  },
  {
    id: "works-across-devices",
    icon: Smartphone,
    title: "Works across devices",
    description:
      "Desk phones, a computer or a mobile app \u2014 where supported, the same number can reach your team wherever they are.",
  },
  {
    id: "replaces-legacy-lines",
    icon: Tag,
    title: "Replaces legacy lines",
    description:
      "A modern alternative to analogue (PSTN) and ISDN services being retired \u2014 moved over with a planned migration, not a rushed switch.",
  },
] as const;

export default function WhatIsCloudPhoneSolutionSection() {
  return (
    <section
      id="what-is-it"
      aria-label="What is a cloud phone solution"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              WHAT IS IT?
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What is a cloud phone solution?
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            It&apos;s a business phone system that runs in the cloud and
            connects over your internet, rather than relying on a traditional
            phone line. Your team can make and take calls across the right
            devices.
          </p>
        </div>

        {/* 3-Column Feature Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLOUD_PHONE_BENEFIT_CARDS.map((card) => {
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

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
