import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Info, MapPin, PhoneCall, Wifi } from "lucide-react";

interface BroadbandVoipServiceSummaryItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const BROADBAND_VOIP_SERVICE_ITEMS: readonly BroadbandVoipServiceSummaryItem[] =
  [
    {
      id: "connectivity",
      icon: Wifi,
      title: "Connectivity",
      subtitle: "Your business broadband",
    },
    {
      id: "business-voice-voip",
      icon: PhoneCall,
      title: "Business voice (VoIP)",
      subtitle: "Calls over your broadband",
    },
  ] as const;

export default function BusinessBroadbandAndVoipHero() {
  return (
    <section
      aria-label="Business Broadband & VoIP"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/voip/bg.png"
        alt="Global network connectivity and business communications skyline"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.92) 0%, rgba(11, 37, 69, 0.80) 50%, rgba(11, 37, 69, 0.62) 100%)",
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none select-none hidden lg:block absolute -bottom-36 -right-24 w-[460px] h-[460px] rounded-full border border-white/10 z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                BUSINESS BUNDLES
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Business Broadband &amp;
              <br />
              VoIP
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Bring your business connectivity and phone together with Zoiko.
              Check what&apos;s available at your premises, size your voice, and
              plan each part &mdash; shown and priced separately, ex VAT,
              confirmed per site. A digital phone needs power and broadband, so
              read the safety points.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#check-availability"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md"
              >
                <MapPin className="w-4 h-4 stroke-[2.2]" />
                <span>Check availability</span>
              </Link>

              <Link
                href="/request-a-tailored-quote"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Request a tailored quote</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                This is a service check, not an order. Options and prices (ex
                VAT) shown before you check are illustrative and confirmed for
                your site. A digital phone needs power and broadband &mdash;
                keep a backup for 999.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  Two services, one business
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Each checked and priced on its own.
                </p>
              </div>

              <div className="space-y-3.5">
                {BROADBAND_VOIP_SERVICE_ITEMS.map((service) => {
                  const IconComponent = service.icon;

                  return (
                    <div
                      key={service.id}
                      className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3.5 flex items-center gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                        <IconComponent className="w-5 h-5 stroke-[2.2]" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {service.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                          {service.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  You don&apos;t have to take both &mdash; mix what suits your
                  business, where each is available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
