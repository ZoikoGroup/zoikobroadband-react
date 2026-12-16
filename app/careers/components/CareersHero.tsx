import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Info, Search, UserRound } from "lucide-react";

interface HowWeHireItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const HOW_WE_HIRE_ITEMS: readonly HowWeHireItem[] = [
  {
    id: "real-roles",
    icon: Search,
    title: "Real roles only",
    subtitle: "Verified before listing",
  },
  {
    id: "apply-securely",
    icon: FileText,
    title: "Apply securely",
    subtitle: "Through official channels",
  },
  {
    id: "adjustments",
    icon: UserRound,
    title: "Adjustments welcome",
    subtitle: "Ask us privately",
  },
] as const;

export default function CareersHero() {
  return (
    <section
      aria-label="Careers"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/careers/careers-hero-bg.webp"
        alt="Colleagues talking in a bright, modern city office"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.85) 0%, rgba(11, 37, 69, 0.55) 50%, rgba(11, 37, 69, 0.25) 100%)",
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none select-none hidden lg:block absolute -bottom-36 right-24 w-[460px] h-[460px] rounded-full border border-white/10 z-0"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                ABOUT ZOIKO
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Careers
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Interested in working at Zoiko? This page shows genuine, verified
              openings when we have them, explains how we hire, and lets you
              apply securely or register your interest. We only list real roles
              &mdash; you&apos;ll never find an invented vacancy here.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#open-roles"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>See open roles</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#register-interest"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Register your interest</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                We&apos;ll never ask you to pay a fee to apply, and we&apos;ll
                never request money or bank details to &ldquo;secure&rdquo; a
                role. Verify any offer through our official channels.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  How we hire
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Honest and accessible.
                </p>
              </div>

              <div className="space-y-3">
                {HOW_WE_HIRE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-4 flex items-center gap-4"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 stroke-[2.2]" />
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
                  );
                })}
              </div>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  If there are no roles right now, we&apos;ll say so plainly
                  &mdash; and you can still register interest.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
