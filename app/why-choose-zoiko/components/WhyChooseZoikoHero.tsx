import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Info, MapPin, Shield } from "lucide-react";

interface HonestPointItem {
  readonly id: string;
  readonly icon: React.ComponentType<{ className?: string }>;
  readonly title: string;
  readonly subtitle: string;
}

const HONEST_POINTS: readonly HonestPointItem[] = [
  {
    id: "claims-we-can-stand-behind",
    icon: Check,
    title: "Claims we can stand behind",
    subtitle: "Qualified, not inflated",
  },
  {
    id: "confirmed-at-your-address",
    icon: MapPin,
    title: "Confirmed at your address",
    subtitle: "Not assumed from a postcode",
  },
  {
    id: "safety-taken-seriously",
    icon: Shield,
    title: "Safety taken seriously",
    subtitle: "Especially digital voice & 999",
  },
] as const;

export default function WhyChooseZoikoHero() {
  return (
    <section
      aria-label="Why Choose Zoiko"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/why/bg.png"
        alt="Evening street view of brick terraced homes with warm lit windows and a person working inside"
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
              Why Choose Zoiko
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              Reasons customers consider Zoiko for home and business broadband
              &mdash; explained honestly, with the trade-offs, not just the
              upsides. These are things to weigh, not guarantees. What you can
              actually get, and at what price, is confirmed at your exact
              address.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#reasons-to-consider"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
              >
                <span>Reasons to consider us</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Speak to our team</span>
              </Link>
            </div>

            <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed max-w-xl">
              <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
              <p>
                We don&apos;t claim to be &ldquo;the best&rdquo;, &ldquo;the
                cheapest&rdquo; or &ldquo;the fastest&rdquo;. We&apos;d rather
                set out what we offer plainly and let you decide.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex lg:justify-end">
            <div className="w-full max-w-lg rounded-3xl bg-[#FFFFFF0F] backdrop-blur-md border border-white/15 p-6 sm:p-7 shadow-xl">
              <div className="mb-5">
                <h2 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                  Honest by default
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  How we talk about ourselves.
                </p>
              </div>

              <div className="space-y-3">
                {HONEST_POINTS.map((point) => {
                  const IconComponent = point.icon;

                  return (
                    <div
                      key={point.id}
                      className="rounded-2xl bg-[#0B2545]/55 border border-white/10 px-4 py-3.5 flex items-center gap-4"
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#F5B82E] text-[#0E2F52] flex items-center justify-center shrink-0">
                        <IconComponent className="w-4 h-4 stroke-[2.5]" />
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-extrabold text-white leading-snug">
                          {point.title}
                        </h3>
                        <p className="text-xs text-slate-300 mt-0.5 leading-snug">
                          {point.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-start gap-2.5 mt-5 pt-1 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                <Info className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                <p>
                  Where we can&apos;t evidence a claim, we don&apos;t make it.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
