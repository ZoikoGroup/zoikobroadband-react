import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info, Layers, Mail, Network } from "lucide-react";

interface ConnectivityPartItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const CONNECTIVITY_PARTS: readonly ConnectivityPartItem[] = [
  {
    id: "access-network",
    icon: Network,
    title: "Access network",
    subtitle: "The physical fibre/copper",
  },
  {
    id: "wholesale-product",
    icon: Layers,
    title: "Wholesale product",
    subtitle: "How access is provided",
  },
  {
    id: "zoiko",
    icon: Mail,
    title: "Zoiko",
    subtitle: "Your provider & support",
  },
] as const;

export default function OurConnectivityApproachHero() {
  return (
    <section
      aria-label="Our Connectivity Approach"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/our/bg.png"
        alt="Network server rack with glowing fibre optic patch cables"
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
                ABOUT ZOIKO
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
              Our Connectivity Approach
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              How broadband actually reaches you &mdash; the access network, the
              wholesale products, and Zoiko&apos;s role as your provider. This
              is an evidence-led explainer, not a product checker, a network map
              or a service-level guarantee. What you can get is confirmed at
              your exact address.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#how-it-fits-together"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>How it fits together</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/check-availability"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>What can I get?</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                We explain the parts honestly and only claim what we can
                evidence &mdash; we don&apos;t imply we own the network or
                promise perfect uptime.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  Three parts, one connection
                </h2>
                <p className="text-xs text-slate-300 mt-1">Who does what.</p>
              </div>

              <div className="space-y-3">
                {CONNECTIVITY_PARTS.map((part) => {
                  const IconComponent = part.icon;

                  return (
                    <div
                      key={part.id}
                      className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3.5 flex items-center gap-4"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4 stroke-[2.2]" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {part.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                          {part.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  These are different roles &mdash; knowing them helps you read
                  any coverage claim honestly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
