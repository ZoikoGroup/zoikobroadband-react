import React from "react";
import { Wifi, GitFork, Shield, AlertTriangle } from "lucide-react";

interface MultiSiteApproachCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const WAYS_TO_RUN_PHONES_ACROSS_SITES: readonly MultiSiteApproachCard[] = [
  {
    id: "site-local-phones",
    icon: Wifi,
    title: "Site\u2013local phones",
    description:
      "Each site runs its own phones. Simple, but less joined-up across locations.",
  },
  {
    id: "common-routing",
    icon: GitFork,
    title: "Common routing",
    description:
      "One numbering and routing plan across sites, so calls move between locations.",
  },
  {
    id: "hosted-phone-system",
    icon: Shield,
    title: "Hosted phone system",
    description:
      "A cloud phone system all sites connect to, with shared features where supported.",
  },
  {
    id: "staged-hybrid",
    icon: AlertTriangle,
    title: "Staged / hybrid",
    description:
      "Move sites over in stages, or mix approaches during migration \u2014 planned, not rushed.",
  },
] as const;

export default function WaysToRunPhonesAcrossSitesSection() {
  return (
    <section
      id="ways-to-connect"
      aria-label="Ways to run phones across sites"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              WAYS TO CONNECT
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Ways to run phones across sites
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            These are illustrative approaches to discuss &mdash; not a priced
            product list. The right mix is agreed with a specialist, per site.
          </p>
        </div>

        {/* 4-Column Multi-Site Approach Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WAYS_TO_RUN_PHONES_ACROSS_SITES.map((card) => {
            const IconComponent = card.icon;

            return (
              <div
                key={card.id}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-2xs"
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
