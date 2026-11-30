import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown, Info } from "lucide-react";

interface SetupStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const HOW_WE_SET_IT_UP_STEPS: readonly SetupStepItem[] = [
  {
    stepNumber: "1",
    title: "Survey",
    subtitle: "Your team, calls and devices",
  },
  {
    stepNumber: "2",
    title: "Configure",
    subtitle: "Set up to match how you work",
  },
  {
    stepNumber: "3",
    title: "Port & test",
    subtitle: "Numbers moved and checked",
  },
  {
    stepNumber: "4",
    title: "Go live",
    subtitle: "Only after a go/no-go review",
  },
] as const;

export default function DigitalLinesBusinessVoiceHero() {
  return (
    <section className="relative w-full min-h-[650px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center">
      {/* Full-bleed background image */}
      <Image
        src="/Images/digital/6.png"
        alt="Digital lines and business voice cloud connectivity over a workspace device"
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

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Eyebrow, Heading, Copy, Dual CTAs & Non-Activation Footnote */}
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
              Cloud phone solutions
              <br />
              for the way your team
              <br />
              works
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Explore business calling options, understand the setup
              considerations, and speak with a specialist about what fits your
              team. Features and eligibility are confirmed during consultation.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#discuss-your-phone-setup"
                className="inline-flex items-center justify-center bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Discuss your phone setup</span>
                <ArrowRight className="w-4 h-4 ml-2 stroke-[2.2] transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#explore-possible-capabilities"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Explore possible capabilities</span>
              </Link>
            </div>

            {/* Pre-Switch Disclosure Note */}
            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 max-w-xl leading-relaxed">
              <Info className="w-4 h-4 text-slate-200 shrink-0 mt-0.5" />
              <span>
                Review number-transfer, connectivity and emergency-calling
                requirements before changing an existing service. Nothing is
                activated or ported here.
              </span>
            </div>
          </div>

          {/* Right Column: Translucent Glassmorphic 4-Step Setup Card */}
          <div className="lg:col-span-6">
            <div className="bg-[#0E2F52]/45 backdrop-blur-md border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl">
              {/* Card Header */}
              <div className="mb-5">
                <h2 className="text-lg font-extrabold text-white mb-1">
                  How we set it up
                </h2>
                <p className="text-xs sm:text-sm text-slate-300">
                  A planned migration, confirmed at each step.
                </p>
              </div>

              {/* 4-Step Flow with Downward Arrows */}
              <div>
                {HOW_WE_SET_IT_UP_STEPS.map((step, index) => (
                  <React.Fragment key={step.stepNumber}>
                    <div className="bg-[#0B2545]/75 border border-white/10 rounded-2xl px-4 py-3.5 flex items-center gap-4">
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

                    {index < HOW_WE_SET_IT_UP_STEPS.length - 1 && (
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

              {/* Card Bottom Note */}
              <div className="flex items-start gap-2 mt-5 pt-4 border-t border-white/10 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-3.5 h-3.5 text-slate-300 shrink-0 mt-0.5" />
                <span>
                  No number is ported and no go-live date is set until it&apos;s
                  confirmed with you.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
