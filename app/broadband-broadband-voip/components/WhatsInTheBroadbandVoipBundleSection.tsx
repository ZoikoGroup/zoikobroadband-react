import React from "react";
import { PhoneCall, Wifi } from "lucide-react";

interface BroadbandVoipBundleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const BROADBAND_VOIP_BUNDLE_CARDS: readonly BroadbandVoipBundleCardItem[] = [
  {
    id: "connectivity",
    icon: Wifi,
    title: "Connectivity",
    description:
      "Your business broadband. Availability, speed and price depend on your premises \u2014 full fibre where it's built, part fibre elsewhere.",
  },
  {
    id: "business-voice-voip",
    icon: PhoneCall,
    title: "Business voice (VoIP)",
    description:
      "Business calling over your broadband \u2014 desk phones or apps, keep your numbers with a porting check, sized to how your team calls. Needs power and broadband.",
  },
] as const;

export default function WhatsInTheBroadbandVoipBundleSection() {
  return (
    <section
      id="the-two-services"
      aria-label="What's in the bundle"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              THE TWO SERVICES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What&apos;s in the bundle
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Two services you can take together or on their own. Here&apos;s what
            each covers &mdash; the detail is confirmed for your site.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BROADBAND_VOIP_BUNDLE_CARDS.map((card) => {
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
  );
}
