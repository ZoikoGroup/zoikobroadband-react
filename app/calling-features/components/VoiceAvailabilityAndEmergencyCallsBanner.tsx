import React from "react";
import { AlertTriangle } from "lucide-react";

export default function VoiceAvailabilityAndEmergencyCallsBanner() {
  return (
    <section
      id="voice-continuity"
      aria-label="Voice availability and emergency calls"
      className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden py-8 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="bg-[#EEF4FA] border border-[#DCE8F3] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 flex items-start gap-4">
          <div className="w-9 h-9 rounded-xl bg-[#E1ECF7] text-[#0E2F52] flex items-center justify-center shrink-0 mt-0.5">
            <AlertTriangle className="w-4.5 h-4.5 stroke-[2]" />
          </div>

          <div className="space-y-1">
            <h2 className="text-xs sm:text-sm font-extrabold text-[#0E2F52] leading-snug">
              Voice availability and emergency calls
            </h2>

            <p className="text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              Digital business voice usually needs working broadband and power,
              so it may not work during a power cut or broadband outage. Plan a
              backup for emergency (999) calls, and tell us before you switch if
              anyone relies on a phone line, care alarm or telecare device so we
              can talk through continuity. We won&apos;t promise uninterrupted
              service or an unverified fallback.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
