import React from "react";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, ArrowDown, ArrowRight, Info } from "lucide-react";

interface SetupStageItem {
  readonly stepNumber: string;
  readonly title: string;
  readonly subtitle: string;
}

const SETUP_STAGES: readonly SetupStageItem[] = [
  {
    stepNumber: "1",
    title: "Order accepted",
    subtitle: "Your setup is being arranged",
  },
  {
    stepNumber: "2",
    title: "Installation",
    subtitle: "Self-setup, engineer or assisted",
  },
  {
    stepNumber: "3",
    title: "Provisioning",
    subtitle: "The service is set up on the network",
  },
  {
    stepNumber: "4",
    title: "Activation",
    subtitle: "Verified with an ordinary call",
  },
] as const;

export default function InstallationAndSetUpGuidesHero() {
  return (
    <section
      aria-label="Installation & Set-Up Guides"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/hadera/bg8.png"
        alt="Network operations monitors and equipment in a support workspace"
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
                HELP &amp; SUPPORT &bull; GET HELP
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Installation &amp; Set-Up
              <br />
              Guides
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Find your setup path, check you&apos;re ready, and follow safe,
              general steps to get your broadband and phone working. A guide
              doesn&apos;t book or activate anything &mdash; and if you rely on
              your line for care, get help before changing anything.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#setup-steps"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Find my setup steps</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#installation-help"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Get installation help</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <AlertTriangle className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                If you rely on your line for a care alarm or emergencies, read
                the safety panel first and get an assisted review before setting
                anything up.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-4">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  From order to a working phone
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Each stage is confirmed &mdash; not assumed.
                </p>
              </div>

              <div className="space-y-1.5">
                {SETUP_STAGES.map((stage, index) => (
                  <React.Fragment key={stage.stepNumber}>
                    <div className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-2.5 flex items-center gap-4">
                      <div className="w-8 h-8 rounded-lg bg-[#F5B82E] text-[#0E2F52] font-extrabold text-xs sm:text-sm flex items-center justify-center shrink-0">
                        {stage.stepNumber}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {stage.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                          {stage.subtitle}
                        </p>
                      </div>
                    </div>

                    {index < SETUP_STAGES.length - 1 && (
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
                  A dial tone isn&apos;t proof everything works, ticking a box
                  doesn&apos;t confirm live activation, and a guide doesn&apos;t
                  book or activate anything.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
