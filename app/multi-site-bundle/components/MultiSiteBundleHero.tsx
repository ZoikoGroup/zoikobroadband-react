import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";

export default function MultiSiteBundleHero() {
  return (
    <section
      aria-label="Multi-site Bundle"
      className="relative w-full min-h-[600px] bg-[#0B2545] text-white font-sans antialiased overflow-hidden flex items-center"
    >
      <Image
        src="/Images/multi/bg.png"
        alt="Multi-site cloud infrastructure, security and connected devices"
        fill
        className="object-cover object-center"
        priority
      />

      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(11, 37, 69, 0.92) 0%, rgba(11, 37, 69, 0.78) 46%, rgba(11, 37, 69, 0.35) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-xl space-y-6">
          <div className="flex items-center space-x-3">
            <span className="h-[2px] w-7 bg-[#F5B82E]" />
            <span className="text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
              BUSINESS BUNDLES
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white tracking-tight leading-[1.08]">
            Multi-site Bundle
          </h1>

          <p className="text-base sm:text-lg text-slate-200 leading-relaxed">
            Bring connectivity and the services you need across all your sites
            &mdash; voice, mobile, backup and security, chosen per location.
            Build a portfolio of your sites, and we&apos;ll review each one
            separately and plan a bundle with you.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <Link
              href="#plan-my-sites"
              className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-sm px-6 py-3.5 rounded-xl transition-colors shadow-md group"
            >
              <span>Plan my sites</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              href="/contact-us"
              className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-xl transition-colors"
            >
              <span>Speak to a business specialist</span>
            </Link>
          </div>

          <div className="flex items-start gap-2.5 pt-1 text-xs sm:text-sm text-slate-200/90 leading-relaxed">
            <Info className="w-4 h-4 text-[#F5B82E] shrink-0 mt-0.5" />
            <div>
              <span>
                Availability, design, installation and prices are confirmed
                separately for each site. Need only one location?{" "}
              </span>
              <Link
                href="/business-broadband-plans"
                className="underline underline-offset-4 hover:text-white transition-colors font-medium"
              >
                Explore Business Broadband Plans
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
