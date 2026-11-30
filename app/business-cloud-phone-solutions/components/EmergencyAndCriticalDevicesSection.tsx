import React from "react";
import { AlertTriangle, Info } from "lucide-react";

interface SafetyDisclosureItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const SAFETY_DISCLOSURE_ITEMS: readonly SafetyDisclosureItem[] = [
  {
    id: "emergency-calls-999-112-and-your-location",
    icon: AlertTriangle,
    title: "Emergency calls (999 / 112) and your location",
    description:
      "A cloud phone can be used wherever there\u2019s internet, so the address registered for emergency services must be correct \u2014 especially for remote or moving staff. During a power cut or outage it may not be possible to call 999, so keep an alternative such as a charged mobile. We confirm emergency-location details before anything goes live.",
  },
  {
    id: "does-anything-critical-rely-on-your-phone-line",
    icon: Info,
    title: "Does anything critical rely on your phone line?",
    description:
      "Alarms, lifts, telecare, card payment machines and fax can depend on an old phone line. If any apply \u2014 or you\u2019re not sure \u2014 tell us before switching. We\u2019ll arrange a specialist safety review and won\u2019t move a line that something essential depends on until it\u2019s safe.",
  },
] as const;

export default function EmergencyAndCriticalDevicesSection() {
  return (
    <section
      id="emergency-and-devices"
      aria-label="Emergency calls and critical line dependencies"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-4">
        {SAFETY_DISCLOSURE_ITEMS.map((item) => {
          const IconComponent = item.icon;

          return (
            <div
              key={item.id}
              className="bg-[#F4F9FF] border border-gray-200/90 rounded-2xl px-6 py-5 sm:px-7 sm:py-6 flex items-start gap-4 sm:gap-5 shadow-2xs"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center shrink-0 mt-0.5">
                <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
              </div>

              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-extrabold text-[#0E2F52] leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
