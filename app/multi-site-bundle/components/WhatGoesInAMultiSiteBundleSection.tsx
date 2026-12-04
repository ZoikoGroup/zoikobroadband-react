import React from "react";
import { AlertTriangle, Network, Shield, Wifi } from "lucide-react";

interface MultiSiteBundleServiceCardItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const MULTI_SITE_BUNDLE_SERVICES: readonly MultiSiteBundleServiceCardItem[] = [
  {
    id: "per-site-connectivity",
    icon: Wifi,
    title: "Per-site connectivity",
    description:
      "The base at every location \u2014 broadband checked and provisioned per premises.",
  },
  {
    id: "voice-and-mobile",
    icon: Network,
    title: "Voice & mobile",
    description:
      "Business voice and mobile added where they suit a site \u2014 not assumed everywhere.",
  },
  {
    id: "backup-and-security",
    icon: Shield,
    title: "Backup & security",
    description:
      "Backup, resilience and security options per site, where offered and suitable.",
  },
  {
    id: "shared-services",
    icon: AlertTriangle,
    title: "Shared services",
    description:
      "Services that span sites \u2014 like common routing or central management \u2014 where it helps.",
  },
] as const;

export default function WhatGoesInAMultiSiteBundleSection() {
  return (
    <section
      id="services"
      aria-label="What goes in a multi-site bundle"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              SERVICES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What goes in a multi-site bundle
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            Per-site connectivity is the base. Add the services each location
            needs &mdash; illustrative, not a priced product list. The right mix
            is agreed with a specialist, per site.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MULTI_SITE_BUNDLE_SERVICES.map((card) => {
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
