import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Info } from "lucide-react";

interface SwitchingStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const ONE_TOUCH_STEPS: readonly SwitchingStepItem[] = [
  {
    stepNumber: "1",
    title: "You ask your new provider",
    subtitle: "They lead the switch",
  },
  {
    stepNumber: "2",
    title: "You get clear information",
    subtitle: "And give informed consent",
  },
  {
    stepNumber: "3",
    title: "Switch & activation",
    subtitle: "Confirmed, not assumed",
  },
] as const;

export default function SwitchingGuidesHero() {
  return (
    <section
      aria-label="Switching Guides"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/switching/bg.png"
        alt="Laptop and digital network analytics interface representing UK broadband switching"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.92) 0%, rgba(11, 37, 69, 0.80) 52%, rgba(11, 37, 69, 0.66) 100%)",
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
                GUIDES &amp; ADVICE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Switching Guides
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Understand how broadband switching works in the UK &mdash; with
              One Touch Switch, your new provider leads it, so you don&apos;t
              cancel your old one. This page explains the process, the
              information and consent involved, what happens to your number, and
              how activation is confirmed. It explains the process &mdash; it
              doesn&apos;t start a switch or contact anyone.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>How it works, step by step</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/check-availability"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Ready to switch?</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                This is general information. Nothing here places an order,
                contacts your old provider, ports a number or books an engineer.
                For emergencies, call 999.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  One Touch Switch
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Your new provider does the work.
                </p>
              </div>

              <div className="space-y-2.5">
                {ONE_TOUCH_STEPS.map((step, index) => (
                  <React.Fragment key={step.stepNumber}>
                    <div className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3.5 flex items-center gap-4">
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] font-extrabold text-sm flex items-center justify-center shrink-0">
                        {step.stepNumber}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {step.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>

                    {index < ONE_TOUCH_STEPS.length - 1 && (
                      <div
                        className="flex justify-center py-0.5 text-slate-300/75"
                        aria-hidden="true"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  An indicative date isn&apos;t a confirmed activation date
                  &mdash; a confirmed date is agreed with you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
