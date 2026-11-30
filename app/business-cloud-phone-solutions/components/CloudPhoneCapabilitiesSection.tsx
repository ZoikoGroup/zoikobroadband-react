import React from "react";
import {
  CornerDownRight,
  Mail,
  Users,
  Smartphone,
  BarChart2,
  Blocks,
} from "lucide-react";

interface CapabilityCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
  readonly badgeLabel: string;
}

const CLOUD_PHONE_CAPABILITIES: readonly CapabilityCard[] = [
  {
    id: "call-routing-and-menus",
    icon: CornerDownRight,
    title: "Call routing & menus",
    description:
      "Send calls to the right person or team, with menus and opening-hours rules where supported.",
    badgeLabel: "Confirm with specialist",
  },
  {
    id: "voicemail-and-messaging",
    icon: Mail,
    title: "Voicemail & messaging",
    description:
      "Capture messages and notifications, with delivery and access options.",
    badgeLabel: "Confirm with specialist",
  },
  {
    id: "teams-and-queues",
    icon: Users,
    title: "Teams & queues",
    description:
      "Shared numbers, ring groups and queues for busier reception or support lines.",
    badgeLabel: "Confirm with specialist",
  },
  {
    id: "mobile-and-softphone-apps",
    icon: Smartphone,
    title: "Mobile & softphone apps",
    description:
      "Take business calls on a computer or phone, where the app and devices are supported.",
    badgeLabel: "Confirm with specialist",
  },
  {
    id: "reporting",
    icon: BarChart2,
    title: "Reporting",
    description:
      "Permitted call activity summaries, with role-based access and data minimisation.",
    badgeLabel: "Confirm with specialist",
  },
  {
    id: "integrations",
    icon: Blocks,
    title: "Integrations",
    description:
      "Connect to CRM, calendar or collaboration tools, where an approved integration and consent exist.",
    badgeLabel: "Confirm with specialist",
  },
] as const;

export default function CloudPhoneCapabilitiesSection() {
  return (
    <section
      id="capabilities"
      aria-label="What a cloud phone system can do"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              CAPABILITIES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            What a cloud phone system can do
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Common capability areas to talk through. Availability depends on
            your plan and setup &mdash; each is confirmed in consultation, so
            treat these as a starting point, not a bundled feature list.
          </p>
        </div>

        {/* 3x2 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CLOUD_PHONE_CAPABILITIES.map((item) => {
            const IconComponent = item.icon;

            return (
              <div
                key={item.id}
                className="bg-white border border-gray-200/90 rounded-2xl p-6 sm:p-7 flex flex-col justify-between shadow-2xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#EAF2FB] text-[#0A3A66] flex items-center justify-center mb-5 shrink-0">
                    <IconComponent className="w-4.5 h-4.5 stroke-[2]" />
                  </div>

                  <h3 className="font-extrabold text-base text-[#0E2F52] mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EAF2FB] border border-[#D4E4F7] text-[#0A3A66] text-[11px] font-bold">
                    {item.badgeLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Explanatory Footnote */}
        <p className="text-center text-xs text-gray-500 mt-10 max-w-2xl mx-auto leading-relaxed">
          If a capability can&apos;t be confirmed for your plan, we&apos;ll say
          &ldquo;confirm with our team&rdquo; rather than imply it&apos;s
          included.
        </p>
      </div>
    </section>
  );
}
