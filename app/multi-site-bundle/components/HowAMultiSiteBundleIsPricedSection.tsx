import React from "react";
import { Calendar, CreditCard, Home } from "lucide-react";

interface MultiSitePricingCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const MULTI_SITE_PRICING_CARDS: readonly MultiSitePricingCardItem[] = [
  {
    id: "priced-per-site-and-service",
    icon: Home,
    title: "Priced per site & service",
    description:
      "Each location and each service has its own cost (ex VAT). We don\u2019t assume one site\u2019s price applies to another, or imply an unproven saving.",
  },
  {
    id: "one-off-and-ongoing",
    icon: Calendar,
    title: "One-off and ongoing",
    description:
      "Setup, equipment and any managed services are itemised alongside the monthly cost, with the VAT basis shown.",
  },
  {
    id: "clear-before-you-commit",
    icon: CreditCard,
    title: "Clear before you commit",
    description:
      "You\u2019ll see the full picture across your estate before any order \u2014 no total built from incomplete pricing.",
  },
] as const;

export default function HowAMultiSiteBundleIsPricedSection() {
  return (
    <section
      id="costs"
      aria-label="How a multi-site bundle is priced"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              COSTS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How a multi-site bundle is priced
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            We don&apos;t show prices here because they depend on each
            site&apos;s services and scope. Your quote sets out the basis
            clearly (ex VAT) &mdash; and we don&apos;t imply a bundle saving
            unless it genuinely applies.
          </p>
        </div>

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
