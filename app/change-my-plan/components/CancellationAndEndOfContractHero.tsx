import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, FileText, Info, PhoneCall } from "lucide-react";

interface BeforeDecideStepItem {
  readonly stepNumber: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const BEFORE_YOU_DECIDE_STEPS: readonly BeforeDecideStepItem[] = [
  {
    stepNumber: "1",
    icon: ArrowDown,
    title: "Switching away?",
    subtitle: "You may not need to cancel",
  },
  {
    stepNumber: "2",
    icon: PhoneCall,
    title: "Keeping your number?",
    subtitle: "Sort that first",
  },
  {
    stepNumber: "3",
    icon: FileText,
    title: "Check your terms",
    subtitle: "Notice & any charges",
  },
] as const;

export default function CancellationAndEndOfContractHero() {
  return (
    <section
      aria-label="Cancellation & End of Contract"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/hadera/bg16.png"
        alt="Signing a contract with a shield and upward chart icon in a dark blue workspace"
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
                HELP &amp; SUPPORT &bull; CHANGES &amp; MOVING
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Cancellation &amp; End of
              <br />
              Contract
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Thinking of leaving, or reaching the end of your contract?
              Here&apos;s what to check first, how switching differs from
              cancelling, and how to request it. Requesting a cancellation
              isn&apos;t the same as it being approved or complete &mdash; and
              if you&apos;re moving to another provider, you usually don&apos;t
              cancel here.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#before-you-cancel"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Before you cancel</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#request-cancellation"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Request cancellation</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                If you rely on your line for a care alarm or emergencies,
                don&apos;t cancel before it&apos;s safe &mdash; get help first.
                For emergencies, call 999.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  Before you decide
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  A few things worth checking.
                </p>
              </div>

              <div className="space-y-2">
                {BEFORE_YOU_DECIDE_STEPS.map((step, index) => {
                  const IconComponent = step.icon;

                  return (
                    <React.Fragment key={step.stepNumber}>
                      <div className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3 flex items-center gap-4">
                        <div className="w-9 h-9 rounded-xl bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                          <IconComponent className="w-4 h-4 stroke-[2.2]" />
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

                      {index < BEFORE_YOU_DECIDE_STEPS.length - 1 && (
                        <div
                          className="flex justify-start pl-7 text-slate-300/80"
                          aria-hidden="true"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  We&apos;ll confirm your actual notice, dates and any charges
                  from your contract &mdash; we don&apos;t state figures here.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
