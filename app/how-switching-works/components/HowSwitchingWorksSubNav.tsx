import Link from "next/link";

const NAV_LINKS = [
  { label: "Switch, move or upgrade?", href: "#which-one" },
  { label: "Step by step", href: "#step-by-step" },
  { label: "Numbers & services", href: "#numbers-services" },
  { label: "Dates & charges", href: "#dates-charges" },
  { label: "Safety", href: "#safety" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function HowSwitchingWorksSubNav() {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-20 z-30 border-b border-[#E2E8F0] bg-white shadow-[0_1px_2px_0_rgba(12,42,74,0.06)]"
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-6 overflow-x-auto px-6">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap text-[14px] font-semibold leading-[22.4px] text-[#3C4C60] transition-colors hover:text-[#0E2F52]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
