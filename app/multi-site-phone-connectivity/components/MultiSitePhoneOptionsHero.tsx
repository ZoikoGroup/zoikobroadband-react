import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

export default function MultiSitePhoneOptionsHero() {
  return (
    <section className="relative w-full min-h-[540px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center">
      {/* Full-bleed background image */}
      <Image
        src="/Images/site/1.png"
        alt="Isometric mobile interface and connected multi-site business communications illustration"
        fill
        className="object-cover object-center"
        priority
      />

      {/* Deep Navy & Subtle Indigo-Blue Gradient Overlay */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(10, 34, 62, 0.92) 0%, rgba(14, 44, 80, 0.76) 52%, rgba(28, 34, 84, 0.56) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle Decorative Outline Arc on Right */}
      <div
        className="pointer-events-none select-none z-0 hidden md:block absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full border border-white/10"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-xl space-y-6">
          {/* Eyebrow Tag */}
          <div className="flex items-center space-x-3">
            <span className="h-[2px] w-7 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
              DIGITAL LINES &bull; BUSINESS VOICE
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
            Multi-site Phone
            <br />
            Options
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed">
            Plan business phones across all your sites. Build a portfolio of
            your locations, and we&apos;ll review per-site voice readiness,
            numbers and the things that must keep working &mdash; separately for
            each site.
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="#plan-my-sites"
              className="inline-flex items-center justify-center bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
            >
              <span>Plan my sites</span>
              <ArrowRight className="w-4 h-4 ml-2 stroke-[2.2] transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="#speak-to-a-business-specialist"
              className="inline-flex items-center justify-center bg-[#18294A]/70 hover:bg-[#18294A]/90 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors backdrop-blur-xs"
            >
              <span>Speak to a business specialist</span>
            </Link>
          </div>

          {/* Per-Site Confirmation & Single-Location Footnote */}
          <div className="flex items-start gap-2.5 pt-1 text-xs text-slate-200/90 leading-relaxed">
            <Info className="w-4 h-4 text-slate-200 shrink-0 mt-0.5" />
            <span>
              Availability, design, installation and prices are confirmed
              separately for each site. Need only one location?{" "}
              <Link
                href="/business-broadband"
                className="underline underline-offset-2 hover:text-white transition-colors"
              >
                Explore Business Broadband Plans
              </Link>
              .
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
