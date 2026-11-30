import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Info, MapPin } from "lucide-react";

interface AvailabilityStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const HOW_THE_CHECK_WORKS_STEPS: readonly AvailabilityStepItem[] = [
  {
    stepNumber: "1",
    title: "Enter your postcode",
    subtitle: "We find matching addresses",
  },
  {
    stepNumber: "2",
    title: "Choose your exact premises",
    subtitle: "We never guess an address",
  },
  {
    stepNumber: "3",
    title: "See an honest result",
    subtitle: "Available, pending, or not yet",
  },
] as const;

export default function CheckServiceAvailabilityHero() {
  return (
    <section
      aria-label="Check service availability"
      className="relative w-full min-h-[640px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      {/* Full-bleed background image */}
      <Image
        src="/Images/check/1.png"
        alt="Business analytics desk with charts, calculator, folders and tablet"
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
          {/* Left Column: Eyebrow, Heading, Copy, Dual CTAs & Safety Disclaimer */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Tag */}
            <div className="flex items-center space-x-3">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                DIGITAL LINES &bull; PHONE &amp; VOICE
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Check service
              <br />
              availability
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              See whether digital voice can be offered at your address. Enter
              your postcode and choose your exact premises for an honest result
              &mdash; this is a service check, not an order, and availability
              never overrides a safety point.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#address-checker"
                className="inline-flex items-center justify-center bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <MapPin className="w-4 h-4 mr-2 stroke-[2.2]" />
                <span>Find my address</span>
              </Link>

              <Link
                href="#get-help"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Get help</span>
              </Link>
            </div>

            {/* Consultative Safety Footnote */}
            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 max-w-xl leading-relaxed">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <span>
                This is a service check, not a confirmed order. A positive
                result still needs a readiness and safety check before anything
                changes.
              </span>
            </div>
          </div>

          {/* Right Column: Translucent Glassmorphic 3-Step Availability Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF0F] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Card Header */}
              <div className="mb-5">
                <h2 className="text-lg font-extrabold text-white mb-1">
                  How the check works
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  A result at property level, not by postcode alone.
                </p>
              </div>

              {/* 3-Step Flow with Downward Arrows */}
              <div>
                {HOW_THE_CHECK_WORKS_STEPS.map((stage, index) => (
                  <React.Fragment key={stage.stepNumber}>
                    <div className="bg-[#08254366] border border-white/10 rounded-2xl px-4 py-3.5 flex items-center gap-4">
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] font-extrabold text-sm flex items-center justify-center shrink-0">
                        {stage.stepNumber}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white leading-snug">
                          {stage.title}
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          {stage.subtitle}
                        </div>
                      </div>
                    </div>

                    {index < HOW_THE_CHECK_WORKS_STEPS.length - 1 && (
                      <div
                        className="py-1.5 pl-7 text-slate-300/80"
                        aria-hidden="true"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Card Bottom Safety Hold Note */}
              <div className="flex items-start gap-2 mt-5 pt-4 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                <span>
                  A positive result never overrides a safety hold &mdash;
                  readiness is checked separately.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
