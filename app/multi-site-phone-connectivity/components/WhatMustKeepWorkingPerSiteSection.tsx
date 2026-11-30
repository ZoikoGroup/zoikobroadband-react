import React from "react";
import { AlertTriangle, MapPin, Shield } from "lucide-react";

interface SiteContinuityCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const SITE_CONTINUITY_CARDS: readonly SiteContinuityCard[] = [
  {
    id: "power-and-outages",
    icon: AlertTriangle,
    title: "Power & outages",
    description:
      "Each site needs power and broadband for calls, including 999. Keep a backup such as a charged mobile at every location, and check it has signal.",
  },
  {
    id: "emergency-location",
    icon: MapPin,
    title: "Emergency location",
    description:
      "For remote or moving staff, the address held for 999 must be correct. We review this per user and confirm registered locations before go-live.",
  },
  {
    id: "continuity-options",
    icon: Shield,
    title: "Continuity options",
    description:
      "Some setups can route to mobiles or voicemail if a site goes down. We discuss realistic, sourced options \u2014 not automatic backup.",
  },
] as const;

export default function WhatMustKeepWorkingPerSiteSection() {
  return (
    <section
      id="safety-and-continuity"
      aria-label="What must keep working, per site"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              SAFETY &amp; CONTINUITY
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What must keep working, per site
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Phones over broadband need power and a working connection, so they
            may not work in an outage. We review this for every site &mdash; and
            hold a site&apos;s readiness if something critical depends on the
            line.
          </p>
        </div>

        {/* Full-Width Critical Dependencies Disclosure Banner */}
        <div className="bg-[#F4F9FF] border border-gray-200/90 rounded-2xl px-6 py-5 sm:px-7 sm:py-6 flex items-start gap-4 sm:gap-5 mb-6 shadow-2xs">
          <div className="w-10 h-10 rounded-xl bg-[#E3EDF8] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-4.5 h-4.5 stroke-[2]" />
          </div>

          <div className="space-y-1.5">
            <h3 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug">
              Critical dependencies are reviewed site by site
            </h3>

            <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              Care alarms, lifts, telecare, fire/intruder alarms and payment
              devices can depend on a phone line. If any site has one &mdash; or
              you&apos;re not sure &mdash; flag it. We hold that site&apos;s
              readiness and arrange a specialist safety review, and we
              won&apos;t migrate a line something essential depends on until
              it&apos;s safe. We don&apos;t make a blanket backup or &ldquo;no
              downtime&rdquo; promise.
            </p>
          </div>
        </div>

        {/* 3-Column Continuity Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SITE_CONTINUITY_CARDS.map((card) => {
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
