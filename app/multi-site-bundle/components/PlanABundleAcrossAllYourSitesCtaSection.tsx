import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PlanABundleAcrossAllYourSitesCtaSection() {
  return (
    <section
      aria-label="Plan a bundle across all your sites"
      className="w-full bg-white text-white font-sans antialiased overflow-x-hidden py-12 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-[1300px] mx-auto">
        <div
          className="relative rounded-3xl px-6 py-14 sm:px-10 sm:py-16 lg:px-14 lg:py-20 overflow-hidden shadow-lg"
          style={{
            background:
              "linear-gradient(135deg, #09325C 0%, #072748 55%, #051D36 100%)",
          }}
        >
          <div
            className="pointer-events-none select-none hidden sm:block absolute -bottom-36 -right-24 w-[420px] h-[420px] rounded-full border border-white/10"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
              <span className="text-[11px] font-bold tracking-widest text-[#F5B82E] uppercase">
                READY TO MAP IT OUT?
              </span>
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.12] mb-4">
              Plan a bundle across all
              <br />
              your sites
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-slate-200 leading-relaxed max-w-xl mx-auto mb-7">
              Build your site portfolio and send it to our team, or speak to a
              specialist. We&apos;ll review each location and service separately
              &mdash; no nationwide promises, no blanket backup claims, no
              assumed savings, and prices confirmed per site (ex VAT).
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
              <Link
                href="#plan-my-sites"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-sm group"
              >
                <span>Plan my sites</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/contact-us"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>Speak to a business specialist</span>
              </Link>
            </div>

            <p className="text-[11px] text-slate-300/90 leading-relaxed">
              This page is consultative &mdash; availability and prices are
              confirmed separately for each site, and nothing is ordered here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
