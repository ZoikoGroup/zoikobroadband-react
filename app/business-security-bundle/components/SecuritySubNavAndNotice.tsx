import Link from "next/link";
import { CircleAlert } from "lucide-react";

const NAV = [
  { label: "Guidance vs sold", href: "#guidance-vs-sold" },
  { label: "Protection options", href: "#protection-options" },
  { label: "Responsibilities", href: "#responsibilities" },
  { label: "In an incident", href: "#in-an-incident" },
  { label: "Plan a bundle", href: "#plan-a-bundle" },
  { label: "FAQs", href: "#faqs" },
];

export default function SecuritySubNavAndNotice() {
  return (
    <>
      <nav
        aria-label="Business security bundle sections"
        className="sticky top-20 z-30 w-full border-b border-slate-200 bg-white shadow-[0_2px_6px_-4px_rgba(14,47,82,0.25)]"
      >
        <div className="mx-auto max-w-[1152px] px-4 sm:px-6 xl:px-0">
          <ul className="flex [scrollbar-width:none] [&::-webkit-scrollbar]:hidden items-center gap-8 overflow-x-auto py-4 sm:justify-between sm:gap-6">
            {NAV.map((item) => (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className="whitespace-nowrap text-sm font-medium text-slate-600 transition-colors hover:text-[#0E2F52]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <section
        id="guidance-vs-sold"
        aria-labelledby="guidance-heading"
        className="scroll-mt-36 bg-white px-4 py-9 sm:px-6"
      >
        <div className="mx-auto flex max-w-[1152px] items-start gap-4 rounded-2xl border border-[#0E2F52] border-l-[6px] bg-white px-5 py-5 sm:px-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F1FB] text-[#0E2F52]">
            <CircleAlert aria-hidden className="h-5 w-5" />
          </span>
          <div>
            <h2 id="guidance-heading" className="text-base font-bold text-[#0E2F52]">
              Risk guidance vs sold services
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              This page mixes two things, and keeps them apart.{" "}
              <strong className="text-[#0E2F52]">General risk guidance</strong> is good practice that
              applies to any business &mdash; we share it freely and it isn&rsquo;t a product.{" "}
              <strong className="text-[#0E2F52]">Sold services</strong> are specific, verified
              protections you can take, confirmed for your plan and site. We won&rsquo;t present
              guidance as a guarantee, or a service as doing more than it does.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
