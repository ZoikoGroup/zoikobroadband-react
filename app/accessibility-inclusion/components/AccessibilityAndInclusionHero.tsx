import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FileText, Info, Mail, User } from "lucide-react";

interface HowWeCanHelpItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const HOW_WE_CAN_HELP_ITEMS: readonly HowWeCanHelpItem[] = [
  {
    id: "accessible-contact",
    icon: Mail,
    title: "Accessible contact",
    subtitle: "Text & relay, not voice-only",
  },
  {
    id: "accessible-formats",
    icon: FileText,
    title: "Accessible formats",
    subtitle: "Large print, screen reader...",
  },
  {
    id: "extra-support",
    icon: User,
    title: "Extra support",
    subtitle: "If you need a hand",
  },
] as const;

export default function AccessibilityAndInclusionHero() {
  return (
    <section
      aria-label="Accessibility & Inclusion"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/access/bg.png"
        alt="Diverse team members collaborating at workstations in an inclusive office environment"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.92) 0%, rgba(11, 37, 69, 0.78) 50%, rgba(11, 37, 69, 0.62) 100%)",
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
                LEGAL &amp; TRUST
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Accessibility &amp; Inclusion
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              We want Zoiko to work for everyone. Here are accessible ways to
              reach us, accessible formats, reasonable adjustments and extra
              support, and our accessibility statement. You never have to make a
              voice call to get help &mdash; and for an emergency, call 999.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#accessible-ways-to-reach-us"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Accessible ways to reach us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#extra-support"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Extra support</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                Tell us what works for you &mdash; you don&apos;t have to share
                a diagnosis. We&apos;ll do our best to accommodate, and we
                won&apos;t promise something we can&apos;t deliver.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  How we can help
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Reach us, read us, and get support.
                </p>
              </div>

              <div className="space-y-3">
                {HOW_WE_CAN_HELP_ITEMS.map((item) => {
                  const IconComponent = item.icon;

                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3.5 flex items-center gap-4"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4 stroke-[2.2]" />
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
                  We aim for the website to meet WCAG 2.2 AA, and we keep
                  improving it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
