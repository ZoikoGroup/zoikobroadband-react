import Link from "next/link";
import { CircleAlert } from "lucide-react";

const NAV = [
  { label: "Check availability", href: "#check-availability" },
  { label: "What results mean", href: "#what-results-mean" },
  { label: "Your privacy", href: "#your-privacy" },
  { label: "FAQs", href: "#faqs" },
];

export default function AvailabilitySubNavAndNotice() {
  return (
    <>
      <nav
        aria-label="Check broadband availability sections"
        className="sticky top-20 z-30 w-full border-b border-slate-200 bg-white shadow-[0_2px_6px_-4px_rgba(14,47,82,0.25)]"
      >
        <div className="mx-auto max-w-[1152px] px-4 sm:px-6 xl:px-0">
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

      <section aria-labelledby="property-level-heading" className="bg-white px-4 pt-9 sm:px-6">
        <div className="mx-auto flex max-w-[1152px] items-start gap-4 rounded-2xl border border-[#F0B429] border-l-[6px] bg-[#FFFBF0] px-5 py-5 sm:px-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FDF0CC] text-[#C8900A]">
            <CircleAlert aria-hidden className="h-5 w-5" />
          </span>
          <div>
            <h2 id="property-level-heading" className="text-base font-bold text-[#0E2F52]">
              A property-level check &mdash; not a postcode promise
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              Availability is decided at your exact address, not from a postcode, and it can differ
              between neighbouring premises. We show an honest result and don&rsquo;t claim coverage
              everywhere. If we can&rsquo;t offer broadband at your address, we won&rsquo;t tell you
              there&rsquo;s no broadband &mdash; other providers or technologies may still serve it.
              Nothing here is an order, and we don&rsquo;t look up any account records.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
