import Link from "next/link";

const NAV_LINKS = [
  { label: "How we compare", href: "#how-we-compare" },
  { label: "Compare costs", href: "#compare-costs" },
  { label: "The basis", href: "#the-basis" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function CompareBundleSavingsSubNav() {
  return (
    <nav
      aria-label="Compare bundle savings sections"
      className="sticky top-20 z-30 w-full border-b border-[#E2E8F0] bg-white shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <ul className="flex h-[56px] items-center justify-between gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {NAV_LINKS.map((item) => (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                className="inline-flex items-center whitespace-nowrap rounded-full px-[14px] py-[9px] text-[14px] font-semibold leading-[22.4px] text-[#3C4C60] transition-colors hover:bg-[#EAF2FB]/60 hover:text-[#0E2F52]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
