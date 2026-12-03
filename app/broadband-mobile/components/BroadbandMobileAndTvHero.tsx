import React from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Info, Wifi, Smartphone, Tv } from "lucide-react";

interface HomeBundleServiceItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const HOME_BUNDLE_SERVICES: readonly HomeBundleServiceItem[] = [
  {
    id: "broadband",
    icon: Wifi,
    title: "Broadband",
    subtitle: "Your home connection",
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile",
    subtitle: "SIM or eSIM, subject to coverage",
  },
  {
    id: "tv",
    icon: Tv,
    title: "TV",
    subtitle: "Over the internet, app or box",
  },
] as const;

export default function BroadbandMobileAndTvHero() {
  return (
    <section
      aria-label="Broadband, Mobile & TV"
      className="relative w-full min-h-[640px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      {/* Full-bleed background image */}
      <Image
        src="/Images/broadband/bg.png"
        alt="Home broadband router, streaming box and smart home hub connected across a living room network"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Deep Navy Linear Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.94) 0%, rgba(11, 37, 69, 0.85) 52%, rgba(15, 48, 92, 0.72) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Decorative Outline Circle on Bottom-Right */}
      <div
        className="pointer-events-none select-none z-0 hidden md:block absolute -bottom-28 -right-16 w-[440px] h-[440px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Eyebrow, Heading, Copy, Dual CTAs & Service Check Note */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Tag */}
            <div className="flex items-center space-x-3">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                HOME BUNDLES
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Broadband, Mobile &amp;
              <br />
              TV
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Bring your home broadband, mobile and TV together with Zoiko.
              Check what&apos;s available at your address, then explore each
              part &mdash; shown and priced separately, with prices that include
              VAT and are confirmed per address.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#check-availability"
                className="inline-flex items-center justify-center bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md"
              >
                <MapPin className="w-4 h-4 mr-2 stroke-[2.2]" />
                <span>Check availability</span>
              </Link>

              <Link
                href="#explore-options"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Explore options</span>
              </Link>
            </div>

            {/* Service Check Disclaimer Footnote */}
            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 max-w-xl leading-relaxed">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <span>
                This is a service check, not an order. Options, channels and
                prices shown before you check are illustrative and confirmed for
                your address.
              </span>
            </div>
          </div>

          {/* Right Column: Translucent Glassmorphic 3-Service Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF0F] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Card Header */}
              <div className="mb-5">
                <h2 className="text-lg font-extrabold text-white mb-1">
                  Three services, one home
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  Each checked and priced on its own.
                </p>
              </div>

              {/* 3-Service Stack */}
              <div className="space-y-3">
                {HOME_BUNDLE_SERVICES.map((item) => {
                  const IconComponent = item.icon;

                  return (
                    <div
                      key={item.id}
                      className="bg-[#08254366] border border-white/10 rounded-2xl px-4 py-3.5 flex items-center gap-4"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4 stroke-[2.2]" />
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white leading-snug">
                          {item.title}
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          {item.subtitle}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Card Bottom Note */}
              <div className="flex items-start gap-2 mt-5 pt-4 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                <span>
                  You don&apos;t have to take all three &mdash; mix what suits
                  you, where each is available.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
