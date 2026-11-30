import React from "react";
import { Home, Calendar, CreditCard } from "lucide-react";

interface MultiSitePricingCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const MULTI_SITE_PRICING_CARDS: readonly MultiSitePricingCard[] = [
  {
    id: "priced-per-site",
    icon: Home,
    title: "Priced per site",
    description:
      "Each location has its own setup and costs. We don't assume one site's price applies to another.",
  },
  {
    id: "one-off-and-ongoing",
    icon: Calendar,
    title: "One\u2013off and ongoing",
    description:
      "Setup, equipment and any managed services are itemised alongside the monthly cost, with the VAT basis shown.",
  },
  {
    id: "clear-before-you-commit",
    icon: CreditCard,
    title: "Clear before you commit",
    description:
      "You'll see the full picture across your estate before any order \u2014 no total built from incomplete pricing.",
  },
] as const;

export default function HowMultiSitePhonesArePricedSection() {
  return (
    <section
      id="costs"
      aria-label="How multi-site phones are priced"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COSTS
            </span>
            <span className="h-[2px] w-8 bg-[#F5B82E]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How multi&ndash;site phones are priced
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            We don&apos;t show prices here because they depend on each
            site&apos;s setup, routing and options. Your quote sets out the
            basis clearly, with the VAT basis shown.
          </p>
        </div>

        {/* 3-Column Pricing Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MULTI_SITE_PRICING_CARDS.map((card) => {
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
