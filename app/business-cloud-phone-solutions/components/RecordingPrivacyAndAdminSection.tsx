import React from "react";
import { Mic, ShieldCheck, User } from "lucide-react";

interface PrivacyAndSecurityCard {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const RECORDING_PRIVACY_ADMIN_CARDS: readonly PrivacyAndSecurityCard[] = [
  {
    id: "call-recording",
    icon: Mic,
    title: "Call recording",
    description:
      "Where offered, recording carries legal duties \u2014 a lawful basis, informing people, secure storage, retention limits and controlled access. It\u2019s set up with safeguards, not switched on casually.",
  },
  {
    id: "security-and-access",
    icon: ShieldCheck,
    title: "Security & access",
    description:
      "Verified identity, access controls and encryption where offered. We describe what applies to your plan rather than make unverified security claims.",
  },
  {
    id: "admin-and-permissions",
    icon: User,
    title: "Admin & permissions",
    description:
      "Who can change routing, recording or settings is controlled by role. Permissions are confirmed for your account, not assumed here.",
  },
] as const;

export default function RecordingPrivacyAndAdminSection() {
  return (
    <section
      id="recording-privacy-admin"
      aria-label="Recording, privacy and admin controls"
      className="w-full bg-[#F5F8FC] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              PRIVACY &amp; SECURITY
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Recording, privacy and admin controls
          </h2>

          <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
            Some features touch privacy and the law, and security is a shared
            responsibility. Here&apos;s how we approach it.
          </p>
        </div>

        {/* 3-Column Privacy & Admin Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RECORDING_PRIVACY_ADMIN_CARDS.map((card) => {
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
