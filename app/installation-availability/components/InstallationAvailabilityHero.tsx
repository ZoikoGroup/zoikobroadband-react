import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Info } from "lucide-react";

interface FromOrderToInstalledStepItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const FROM_ORDER_TO_INSTALLED_STEPS: readonly FromOrderToInstalledStepItem[] = [
  {
    stepNumber: "1",
    title: "Availability",
    subtitle: "Can broadband reach the premises?",
  },
  {
    stepNumber: "2",
    title: "Order & survey",
    subtitle: "Method and any checks",
  },
  {
    stepNumber: "3",
    title: "Confirmed date",
    subtitle: "Agreed with you, not here",
  },
] as const;

export default function InstallationAvailabilityHero() {
  return (
    <section
      aria-label="Installation Availability"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/hadera/bg21.png"
        alt="Hand interacting with a glowing digital network interface in a dark blue workspace"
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
                CHECK AVAILABILITY
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Installation Availability
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              What broadband installation involves, what affects whether a
              property can be connected, and why being ready isn&apos;t the same
              as a booked date. This is guidance only &mdash; no appointment,
              slot or date is shown here. A date is confirmed when you order.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#readiness-vs-booking"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>How installation works</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#when-you-order"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Check my address</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                Installation readiness isn&apos;t a booking. We don&apos;t show
                a live calendar, a guaranteed date or a slot here &mdash; those
                are confirmed in your order.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  From order to installed
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Readiness first, a date later.
                </p>
              </div>

              <div className="space-y-2">
                {FROM_ORDER_TO_INSTALLED_STEPS.map((step, index) => (
                  <React.Fragment key={step.stepNumber}>
                    <div className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3 flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-[#F5B82E] text-[#0E2F52] font-extrabold text-xs flex items-center justify-center shrink-0">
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

                    {index < FROM_ORDER_TO_INSTALLED_STEPS.length - 1 && (
                      <div
                        className="flex justify-start pl-7 text-slate-300/80"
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
                  A date is only set once your order is confirmed &mdash; never
                  from this page.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
