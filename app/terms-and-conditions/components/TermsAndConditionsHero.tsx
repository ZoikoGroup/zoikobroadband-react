import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Info } from "lucide-react";

interface TermsStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const TERMS_PAGE_STEPS: readonly TermsStepItem[] = [
  {
    stepNumber: "1",
    title: "Read a summary",
    subtitle: "Plain English, by topic",
  },
  {
    stepNumber: "2",
    title: "See the full terms",
    subtitle: "For the exact detail",
  },
  {
    stepNumber: "3",
    title: "Ask if unsure",
    subtitle: "We'll point you to it",
  },
] as const;

export default function TermsAndConditionsHero() {
  return (
    <section
      aria-label="Terms & Conditions"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/hadera/bg9.png"
        alt="Checklist and contract terms review in a dark blue support workspace"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.92) 0%, rgba(11, 37, 69, 0.78) 50%, rgba(11, 37, 69, 0.60) 100%)",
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
                HELP &amp; SUPPORT &bull; POLICIES &amp; MORE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Terms &amp; Conditions
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Plain-English summaries of the key areas of our terms, so you can
              understand them easily &mdash; with pointers to the full,
              authoritative terms. These summaries are a guide, not legal
              advice, and the full terms and conditions always prevail.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#summaries"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Read the summaries</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/terms-conditions"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>View full terms</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                A summary to aid understanding. Where a summary and the full
                terms differ, the full terms apply. The version that governs
                your service is the one in force when you ordered.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-4">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  How to use this page
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Summaries that point to the detail.
                </p>
              </div>

              <div className="space-y-1.5">
                {TERMS_PAGE_STEPS.map((step, index) => (
                  <React.Fragment key={step.stepNumber}>
                    <div className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3 flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-[#F5B82E] text-[#0E2F52] font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0">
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

                    {index < TERMS_PAGE_STEPS.length - 1 && (
                      <div
                        className="flex justify-start pl-7 text-slate-300/80"
                        aria-hidden="true"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="flex items-start gap-2.5 mt-4 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  The full terms and your contract are what apply &mdash; these
                  summaries don&apos;t change them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
