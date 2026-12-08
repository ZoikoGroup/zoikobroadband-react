import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

interface DistinctionStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const FOUR_DISTINCTION_ITEMS: readonly DistinctionStepItem[] = [
  {
    stepNumber: "1",
    title: "Eligibility check",
    subtitle: "Whether it can be offered",
  },
  {
    stepNumber: "2",
    title: "Indicative price",
    subtitle: "A guide, not confirmed",
  },
  {
    stepNumber: "3",
    title: "Quote",
    subtitle: "Confirmed for your address",
  },
  {
    stepNumber: "4",
    title: "Contract",
    subtitle: "What you agree to",
  },
] as const;

export default function BundleTermsAndEligibilityHero() {
  return (
    <section
      aria-label="Bundle Terms & Eligibility"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/see/bggg.png"
        alt="Colleagues collaborating over bundle terms and eligibility overview"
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
                BUILD YOUR BUNDLE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Bundle Terms &amp;
              <br />
              Eligibility
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              What affects whether you can have a bundle, the terms that matter,
              and the difference between an eligibility check, an indicative
              price, a quote and a contract. This is information only &mdash;
              not an order, not a binding eligibility decision, and not legal
              advice.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#understand-the-basics"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Understand the basics</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#material-terms"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>See material terms</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                Plain-English summaries only. Nothing here is the full contract,
                a confirmed price, or a guaranteed outcome &mdash; the full
                terms apply.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  Four different things
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Keep these apart &mdash; they&apos;re not the same.
                </p>
              </div>

              <div className="space-y-3">
                {FOUR_DISTINCTION_ITEMS.map((item) => (
                  <div
                    key={item.stepNumber}
                    className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3 flex items-center gap-4"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#F5B82E] text-[#0E2F52] font-extrabold text-sm flex items-center justify-center shrink-0">
                      {item.stepNumber}
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  Only the contract is binding &mdash; everything before it is a
                  guide or an estimate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
