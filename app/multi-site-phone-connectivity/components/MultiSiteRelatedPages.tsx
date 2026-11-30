import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface MultiSiteRelatedPageItem {
  readonly title: string;
  readonly href: string;
}

const MULTI_SITE_RELATED_PAGES: readonly MultiSiteRelatedPageItem[] = [
  {
    title: "Build my portfolio",
    href: "#plan-my-sites",
  },
  {
    title: "Cloud Phone Solutions",
    href: "/cloud-phone-solutions",
  },
  {
    title: "Business Calling Features",
    href: "/business-calling-features",
  },
  {
    title: "Keep Your Phone Number",
    href: "/keep-your-phone-number",
  },
  {
    title: "Request a Tailored Quote",
    href: "/request-a-tailored-quote",
  },
  {
    title: "Emergency Calling Guidance",
    href: "/emergency-calling-guidance",
  },
] as const;

export default function MultiSiteRelatedPages() {
  return (
    <section
      id="related-pages"
      aria-label="Related pages"
      className="w-full bg-white text-[#0E2F52] font-sans antialiased overflow-x-hidden py-16 px-4 sm:px-6 lg:px-8"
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
          {MULTI_SITE_RELATED_PAGES.map((page) => (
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
  );
}
