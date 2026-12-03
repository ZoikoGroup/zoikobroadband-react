import React from "react";
import { CreditCard, Info, Shield } from "lucide-react";

interface SavingsPrincipleCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const SAVINGS_PRINCIPLES: readonly SavingsPrincipleCardItem[] = [
  {
    id: "shown-separately",
    icon: CreditCard,
    title: "Shown separately",
    description:
      "Any saving is shown as its own, optional comparison \u2014 not blended into a bundle\u2019s headline price.",
  },
  {
    id: "based-on-what-you-tell-us",
    icon: Info,
    title: "Based on what you tell us",
    description:
      "A personal estimate uses figures you choose to enter \u2014 it\u2019s never required, and we don\u2019t assume your current costs.",
  },
  {
    id: "confirmed-before-you-order",
    icon: Shield,
    title: "Confirmed before you order",
    description:
      "Any genuine saving, along with fees, terms and the comparison period, is set out in full before you commit.",
  },
] as const;

export default function HowWeTreatSavingsSection() {
  return (
    <section
      id="about-savings"
      aria-label='How we treat "savings"'
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              ABOUT SAVINGS
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            How we treat &ldquo;savings&rdquo;
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            We keep savings honest and separate &mdash; never baked into a
            headline you can&apos;t check.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SAVINGS_PRINCIPLES.map((card) => {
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
