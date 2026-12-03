import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CompareBusinessBundlesCtaSection() {
  return (
    <section
      aria-label="Compare business bundles for your site"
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
                COMPARE &amp; DECIDE
              </span>
              <span className="h-[2px] w-7 bg-[#F5B82E]" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.12] mb-4">
              Compare business
              <br />
              bundles for your site
            </h2>

            <p className="text-xs sm:text-sm md:text-[15px] text-slate-200 leading-relaxed max-w-xl mx-auto mb-7">
              Pick your services, check availability, and line up two or three
              bundles in a clear matrix &mdash; prices ex VAT, confirmed per
              site. No hidden fees, no auto-advancing prices, and no saving
              implied unless it genuinely applies.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3.5 mb-5">
              <Link
                href="#choose-bundles"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-sm group"
              >
                <span>Start comparison</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="#how-we-compare"
                className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/25 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
              >
                <span>How we compare</span>
              </Link>
            </div>

            <p className="text-[11px] text-slate-300/90 leading-relaxed">
              Comparison only &mdash; not an order, and no price or offer is
              represented as live.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
