import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Info } from "lucide-react";

interface ComplaintStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const COMPLAINT_HANDLING_STEPS: readonly ComplaintStepItem[] = [
  {
    stepNumber: "1",
    title: "You raise it",
    subtitle: "Through a verified route",
  },
  {
    stepNumber: "2",
    title: "We investigate",
    subtitle: "And keep you updated",
  },
  {
    stepNumber: "3",
    title: "Independent ADR",
    subtitle: "If it isn't resolved",
  },
] as const;

export default function ComplaintsAndResolutionHero() {
  return (
    <section
      aria-label="Complaints & Resolution"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/hadera/bg10.png"
        alt="Compliance and resolution governance interface over a dark blue background"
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
              Complaints &amp;
              <br />
              Resolution
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              If something&apos;s gone wrong, tell us &mdash; we&apos;ll work to
              put it right. Here&apos;s how to raise a complaint, what happens
              next, and how to escalate to an independent scheme if we
              can&apos;t resolve it. Raising a complaint won&apos;t affect your
              service or your rights.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#how-to-complain"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>How to complain</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#raise-a-complaint"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Raise a complaint</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                We log complaints separately with a reference, and we won&apos;t
                stand in the way of independent escalation. This isn&apos;t an
                emergency service &mdash; for emergencies, call 999.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-4">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  How we handle it
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Raise, resolve, and escalate if needed.
                </p>
              </div>

              <div className="space-y-1.5">
                {COMPLAINT_HANDLING_STEPS.map((step, index) => (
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

                    {index < COMPLAINT_HANDLING_STEPS.length - 1 && (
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
                  If we reach deadlock, or it isn&apos;t resolved in time, you
                  can take it to an independent scheme.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
