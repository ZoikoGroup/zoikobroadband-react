import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface RelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const RELATED_PAGES: readonly RelatedPageItem[] = [
  {
    title: "Explore features",
    href: "#explore-features",
  },
  {
    title: "Home Digital Phone",
    href: "/home-digital-phone",
  },
  {
    title: "How Digital Voice Works",
    href: "/how-digital-voice-works",
  },
  {
    title: "Keep Your Phone Number",
    href: "/keep-your-phone-number",
  },
  {
    title: "Help & Troubleshooting",
    href: "/help-and-troubleshooting",
  },
  {
    title: "Emergency Calling Guidance",
    href: "/emergency-calling-guide",
  },
] as const;

export default function CallingFeaturesRelatedPagesAndCta() {
  return (
    <div className="w-full bg-[#FFFFFF] text-[#0E2F52] font-sans antialiased overflow-x-hidden">
      {/* Related Pages Section */}
      <section
        aria-label="Related pages"
        className="w-full pt-16 pb-10 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center space-x-3 mb-3">
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
              <span className="text-xs font-bold tracking-widest text-[#D97706] uppercase">
                KEEP EXPLORING
              </span>
              <span className="h-[2px] w-8 bg-[#F59E0B]" />
            </div>

            <h2 className="text-3xl sm:text-[38px] font-extrabold text-[#0E2F52] tracking-tight leading-tight">
              Related pages
            </h2>
          </div>

          {/* 3x2 Related Pages Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RELATED_PAGES.map((page) => (
              <Link
                key={page.title}
                href={page.href}
                className="group bg-white border border-gray-200/90 hover:border-[#0A3A66]/45 rounded-2xl px-6 py-5 flex items-center justify-between gap-4 transition-all shadow-2xs hover:shadow-sm"
              >
                <span className="font-bold text-sm sm:text-[15px] text-[#0E2F52] group-hover:text-[#0A3A66] transition-colors">
                  {page.title}
                </span>

                <ArrowRight className="w-4 h-4 text-[#0E2F52] shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final Navy Consultative CTA Banner */}
      <section
        aria-label="Tell us what you need, and we'll confirm and price it"
        className="w-full pt-4 pb-16 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-6xl mx-auto">
          <div
            className="relative rounded-3xl overflow-hidden px-6 py-14 sm:px-12 sm:py-16 text-center text-white shadow-lg"
            style={{
              background:
                "linear-gradient(135deg, #072A4E 0%, #0A3A66 55%, #08345F 100%)",
            }}
          >
            {/* Subtle Decorative Outline Circle on Bottom-Right */}
            <div
              className="pointer-events-none select-none absolute -bottom-24 -right-12 w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-white/10"
              aria-hidden="true"
            />

            <div className="relative z-10 max-w-2xl mx-auto">
              {/* Eyebrow Tag */}
              <div className="flex items-center justify-center space-x-2.5 mb-4">
                <span className="h-[2px] w-6 bg-[#F5B82E]" />
                <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#F5B82E] uppercase">
                  READY TO IMPROVE HOW YOU HANDLE CALLS?
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-[1.15] mb-4">
                Tell us what you need, and
                <br />
                we&apos;ll confirm and price it
              </h2>

              {/* Supporting Copy */}
              <p className="text-xs sm:text-sm md:text-[15px] text-slate-200/90 leading-relaxed mb-8 max-w-xl mx-auto">
                Add features to compare, then request a tailored quote.
                We&apos;ll check availability for your account and set out the
                costs &mdash; no activation, no pre-ticked marketing, no
                surprises.
              </p>

              {/* Dual Action Buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3.5 mb-6">
                <Link
                  href="#explore-features"
                  className="inline-flex items-center justify-center gap-2 bg-[#F5B82E] hover:bg-amber-400 text-[#0E2F52] font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors shadow-sm group"
                >
                  <span>Explore features</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <Link
                  href="#ask-about-a-feature"
                  className="inline-flex items-center justify-center bg-white/5 hover:bg-white/15 text-white border border-white/30 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition-colors"
                >
                  <span>Ask about a feature</span>
                </Link>
              </div>

              {/* Consultative Disclaimer Footnote */}
              <p className="text-[11px] sm:text-xs text-slate-300/80 max-w-md mx-auto leading-relaxed">
                This page is informational &mdash; nothing is activated or
                billed here.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
