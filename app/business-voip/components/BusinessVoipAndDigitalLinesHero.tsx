import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Info } from "lucide-react";

interface MigrationStageItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const HOW_MIGRATION_WORKS_STEPS: readonly MigrationStageItem[] = [
  {
    stepNumber: "1",
    title: "Discovery",
    subtitle: "Your calls, numbers and devices",
  },
  {
    stepNumber: "2",
    title: "Technical & safety check",
    subtitle: "Including essential devices",
  },
  {
    stepNumber: "3",
    title: "Port & setup plan",
    subtitle: "Agreed, not auto-scheduled",
  },
  {
    stepNumber: "4",
    title: "Cutover & confirm",
    subtitle: "Only after a go/no-go review",
  },
] as const;

export default function BusinessVoipAndDigitalLinesHero() {
  return (
    <section
      aria-label="Business VoIP and digital lines"
      className="relative w-full min-h-[650px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      {/* Full-bleed background image */}
      <Image
        src="/Images/voip/1.jpg"
        alt="Business specialist on a phone call in a modern operations environment"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Deep Navy Linear Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.94) 0%, rgba(11, 37, 69, 0.84) 52%, rgba(15, 48, 92, 0.68) 100%)",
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
          {/* Left Column: Eyebrow, Heading, Copy, Dual CTAs & Consultative Notice */}
          <div className="lg:col-span-6 space-y-6">
            {/* Eyebrow Tag */}
            <div className="flex items-center space-x-3">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                DIGITAL LINES &bull; BUSINESS VOICE
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Business VoIP &amp; digital
              <br />
              lines
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Move your business calling to a digital line, at your pace. This
              page explains how VoIP works and walks you through a guided,
              no-obligation inquiry &mdash; so we can plan a safe migration
              around your numbers, devices and the things that must keep
              working.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#guided-inquiry"
                className="inline-flex items-center justify-center bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Start the guided inquiry</span>
                <ArrowRight className="w-4 h-4 ml-2 stroke-[2.2] transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#speak-to-a-specialist"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Speak to a specialist</span>
              </Link>
            </div>

            {/* Consultative Non-Billing Footnote */}
            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 max-w-xl leading-relaxed">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <span>
                This is a consultative inquiry, not an order. Nothing is
                activated, ported or billed from this page.
              </span>
            </div>
          </div>

          {/* Right Column: Translucent Glassmorphic 4-Stage Migration Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#0E2F52]/45 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Card Header */}
              <div className="mb-5">
                <h2 className="text-lg font-extrabold text-white mb-1">
                  How migration works
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  Dependency-first, never rushed by a deadline.
                </p>
              </div>

              {/* 4-Stage Flow with Downward Arrows */}
              <div>
                {HOW_MIGRATION_WORKS_STEPS.map((stage, index) => (
                  <React.Fragment key={stage.stepNumber}>
                    <div className="bg-[#0B2545]/75 border border-white/10 rounded-2xl px-4 py-3.5 flex items-center gap-4">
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

                    {index < HOW_MIGRATION_WORKS_STEPS.length - 1 && (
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

              {/* Card Bottom Go/No-Go Approval Note */}
              <div className="flex items-start gap-2 mt-5 pt-4 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                <span>
                  No cutover, port or go-live date is set until it&apos;s
                  reviewed and approved.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
