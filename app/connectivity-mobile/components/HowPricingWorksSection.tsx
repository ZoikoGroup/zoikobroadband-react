import React from "react";
import { Calendar, CreditCard, Info, Shield } from "lucide-react";

interface PricingPrincipleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const PRICING_PRINCIPLE_CARDS: readonly PricingPrincipleCardItem[] = [
  {
    id: "priced-per-service",
    icon: CreditCard,
    title: "Priced per service",
    description:
      "Connectivity and mobile each have their own price (ex VAT). You'll see them clearly before you order.",
  },
  {
    id: "contract-terms",
    icon: Calendar,
    title: "Contract terms",
    description:
      "Each service's minimum term, renewal and any early-exit terms are shown up front.",
  },
  {
    id: "no-assumed-savings",
    icon: Info,
    title: "No assumed savings",
    description:
      "We don't claim a bundle discount unless it genuinely applies and is set out in your quote.",
  },
  {
    id: "clear-before-you-commit",
    icon: Shield,
    title: "Clear before you commit",
    description:
      "The full picture across any services you choose is confirmed before any order \u2014 no surprises at checkout.",
  },
] as const;

export default function HowPricingWorksSection() {
  return (
    <section
      id="price-and-terms"
      aria-label="How pricing works"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PRICE &amp; TERMS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How pricing works
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Honest and separate. We don&apos;t bury costs or imply a saving we
            haven&apos;t set out.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRICING_PRINCIPLE_CARDS.map((card) => {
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
