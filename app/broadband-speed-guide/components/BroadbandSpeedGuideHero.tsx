import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUp, Clock, Info, Wifi } from "lucide-react";

interface SpeedSummaryItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const SPEED_SUMMARY_ITEMS: readonly SpeedSummaryItem[] = [
  {
    id: "download-and-upload",
    icon: ArrowUp,
    title: "Download & upload",
    subtitle: "Two directions, both matter",
  },
  {
    id: "latency",
    icon: Clock,
    title: "Latency",
    subtitle: "Responsiveness, not just speed",
  },
  {
    id: "wi-fi-matters",
    icon: Wifi,
    title: "Wi-Fi matters",
    subtitle: "It can be slower than the line",
  },
] as const;

export default function BroadbandSpeedGuideHero() {
  return (
    <section
      aria-label="Broadband Speed Guide"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/speed/bg.png"
        alt="Nighttime city traffic light trails with wireless connectivity wave graphics"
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
                GUIDES &amp; ADVICE
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Broadband Speed Guide
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              What broadband speed really means &mdash; and why one
              &ldquo;Mbps&rdquo; number doesn&apos;t tell the whole story. We
              explain download, upload and latency, the different kinds of speed
              figure, and what affects the speed you actually get. This is a
              guide, not a live test, a quote or a speed guarantee.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#understand-speed-figures"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Understand speed figures</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/which-speed-do-i-need"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>How much do I need?</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                Mbps measures data rate &mdash; it isn&apos;t a promise of the
                speed on every device. Your real speed depends on the line, your
                Wi-Fi and your setup.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  In one minute
                </h2>
                <p className="text-xs text-slate-300 mt-1">Speed, honestly.</p>
              </div>

              <div className="space-y-3">
                {SPEED_SUMMARY_ITEMS.map((item) => {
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
                  An advertised average isn&apos;t a personal guarantee &mdash;
                  your confirmed figure comes with your order.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
