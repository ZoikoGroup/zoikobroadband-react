import Link from "next/link";
import { CircleAlert } from "lucide-react";

const NAV = [
  { label: "Browse FAQs", href: "#browse-faqs" },
  { label: "Check your address", href: "#check-your-address" },
  { label: "Related guides", href: "#related-guides" },
];

export default function CoverageSubNavAndNotice() {
  return (
    <>
      <nav
        aria-label="Broadband coverage FAQs sections"
        className="sticky top-20 z-30 w-full border-b border-slate-200 bg-white shadow-[0_2px_6px_-4px_rgba(14,47,82,0.25)]"
      >
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <ul className="flex items-center gap-8 overflow-x-auto py-4 [scrollbar-width:none] sm:justify-between sm:gap-6 [&::-webkit-scrollbar]:hidden">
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

      <section aria-labelledby="explainer-heading" className="bg-white px-4 py-9 sm:px-6">
        <div className="mx-auto flex max-w-[1152px] items-start gap-4 rounded-2xl border border-[#F0B429] border-l-[6px] bg-[#FFFBF0] px-5 py-5 sm:px-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FDF0CC] text-[#C8900A]">
            <CircleAlert aria-hidden className="h-5 w-5" />
          </span>
          <div>
            <h2 id="explainer-heading" className="text-base font-bold text-[#0E2F52]">
              An explainer &mdash; not a coverage map or a quote
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              This page answers general coverage questions. It isn&rsquo;t a live availability check,
              and a coverage map or postcode doesn&rsquo;t confirm what you can order &mdash;
              availability is decided at your exact property and can differ between neighbours.
              Speeds mentioned are general and not guaranteed. For a real result, check your address.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
