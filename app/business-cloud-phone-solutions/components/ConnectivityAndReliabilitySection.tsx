import React from "react";
import { Wifi, AlertTriangle, Shield } from "lucide-react";

interface ConnectivityCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const CONNECTIVITY_AND_RELIABILITY_CARDS: readonly ConnectivityCard[] = [
  {
    id: "broadband-and-local-network",
    icon: Wifi,
    title: "Broadband & local network",
    description:
      "Enough upload, low latency and a stable network help call quality. Congestion, poor Wi-Fi or local issues can affect calls.",
  },
  {
    id: "power-and-outages",
    icon: AlertTriangle,
    title: "Power & outages",
    description:
      "Cloud phones need power and broadband, so they may not work in a power cut or outage. Plan a backup for important calls.",
  },
  {
    id: "resilience-options",
    icon: Shield,
    title: "Resilience options",
    description:
      "Some setups can route to mobiles or voicemail if a site goes down. We discuss realistic, sourced options \u2014 not automatic backup.",
  },
] as const;

export default function ConnectivityAndReliabilitySection() {
  return (
    <section
      id="connectivity"
      aria-label="Connectivity and reliability"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              CONNECTIVITY
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Connectivity and reliability
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Because calls run over the internet, your connection shapes the
            experience. We flag what matters &mdash; without promising
            uninterrupted service.
          </p>
        </div>

        {/* 3-Column Connectivity & Reliability Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CONNECTIVITY_AND_RELIABILITY_CARDS.map((card) => {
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
