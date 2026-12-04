import React from "react";
import { AlertCircle, AlertTriangle } from "lucide-react";

interface VoiceSafetyNoticeItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly description: string;
}

const VOICE_SAFETY_NOTICES: readonly VoiceSafetyNoticeItem[] = [
  {
    id: "power-cuts-outages-and-999",
    icon: AlertTriangle,
    title: "Power cuts, outages and 999",
    description:
      "Business voice needs power and broadband, so it may not work in a power cut or outage \u2014 including for 999. Keep a backup such as a charged mobile at each site, and make sure the address held for emergency services is correct, especially for remote staff. Never call 999 to test.",
  },
  {
    id: "lifts-alarms-telecare-and-critical-lines",
    icon: AlertCircle,
    title: "Lifts, alarms, telecare and critical lines",
    description:
      "Lifts, fire/intruder alarms, telecare, card machines and other equipment can depend on a phone line. If any apply \u2014 or you're not sure \u2014 tell us before switching. We'll arrange a specialist safety review and won't migrate a line something essential depends on until it's safe.",
  },
] as const;

export default function ImportantSafetyPointsForBusinessVoiceSection() {
  return (
    <section
      id="safety"
      aria-label="Important safety points for business voice"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="flex items-center justify-center space-x-3 mb-3">
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
            <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
              BACKUP &amp; EMERGENCIES
            </span>
            <span className="h-[2px] w-8 bg-[#F59E0B]" />
          </div>

          <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight mb-3 leading-tight">
            Important safety points for business
            <br />
            voice
          </h2>

          <p className="text-xs sm:text-sm md:text-[15px] text-gray-600 leading-relaxed">
            VoIP runs over your broadband, so there are a couple of things to
            plan for before you rely on it.
          </p>
        </div>

        <div className="space-y-4">
          {VOICE_SAFETY_NOTICES.map((item) => {
            const IconComponent = item.icon;

            return (
              <div
                key={item.id}
                className="bg-[#FDF5F3] border border-[#F5D3CA] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4"
              >
                <div className="w-9 h-9 rounded-xl bg-[#FBE4DD] text-[#C2410C] flex items-center justify-center shrink-0 mt-0.5">
                  <IconComponent className="w-4.5 h-4.5 stroke-[2.2]" />
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#7C2D12] leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#7C2D12]/85 leading-relaxed">
                    {item.description}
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
