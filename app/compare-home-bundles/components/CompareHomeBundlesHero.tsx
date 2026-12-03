import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Info } from "lucide-react";

interface CompareStepItem {
  readonly id: string;
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const COMPARE_STEPS: readonly CompareStepItem[] = [
  {
    id: "pick-your-services",
    stepNumber: "1",
    title: "Pick your services",
    subtitle: "Broadband, phone, mobile, TV",
  },
  {
    id: "choose-2-3-bundles",
    stepNumber: "2",
    title: "Choose 2\u20133 bundles",
    subtitle: "We line them up fairly",
  },
  {
    id: "see-a-clear-matrix",
    stepNumber: "3",
    title: "See a clear matrix",
    subtitle: "Inclusions and cost, incl VAT",
  },
] as const;

export default function CompareHomeBundlesHero() {
  return (
    <section
      aria-label="Compare Home Bundles"
      className="relative w-full min-h-[640px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      {/* Full-bleed background image */}
      <Image
        src="/Images/compare/1.png"
        alt="Global network connectivity, skyline and connected mobile and tablet screens"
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
          {/* Left Column: Eyebrow, Heading, Copy, Dual CTAs & Comparison Note */}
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
              Compare Home
              <br />
              Bundles
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Choose the services you want, check availability, and compare
              Zoiko home bundles side by side. Each bundle is shown honestly
              &mdash; prices include VAT and are confirmed per address, and
              nothing here is a live offer.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#start-comparison"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Start comparison</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#how-we-compare"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>How we compare</span>
              </Link>
            </div>

            {/* Illustrative Comparison Footnote */}
            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 max-w-xl leading-relaxed">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <span>
                Comparison only &mdash; prices and inclusions shown are
                illustrative, confirmed per address, and no saving is implied
                unless it genuinely applies.
              </span>
            </div>
          </div>

          {/* Right Column: Translucent Glassmorphic Comparison Steps Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#FFFFFF0F] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Card Header */}
              <div className="mb-5">
                <h2 className="text-lg font-extrabold text-white mb-1">
                  How we compare
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  Honest, side by side.
                </p>
              </div>

              {/* 3-Step Flow */}
              <div className="space-y-2.5">
                {COMPARE_STEPS.map((step, index) => (
                  <React.Fragment key={step.id}>
                    <div className="bg-[#08254366] border border-white/10 rounded-2xl px-4 py-3.5 flex items-center gap-4">
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] font-extrabold text-sm flex items-center justify-center shrink-0">
                        {step.stepNumber}
                      </div>
                      <div>
                        <div className="font-bold text-sm text-white leading-snug">
                          {step.title}
                        </div>
                        <div className="text-xs text-slate-300 mt-0.5">
                          {step.subtitle}
                        </div>
                      </div>
                    </div>

                    {index < COMPARE_STEPS.length - 1 && (
                      <div
                        className="flex justify-center py-0.5 text-slate-400/80"
                        aria-hidden="true"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Card Bottom Note */}
              <div className="flex items-start gap-2 mt-5 pt-4 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                <span>
                  We show cost differences plainly &mdash; never a
                  &ldquo;saving&rdquo; we can&apos;t stand behind.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
