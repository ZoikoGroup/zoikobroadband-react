import Link from "next/link";

const NAV_LINKS = [
  { label: "Your equipment", href: "#your-equipment" },
  { label: "What to do", href: "#what-to-do" },
  { label: "How returns work", href: "#how-returns-work" },
  { label: "Recycling", href: "#recycling" },
  { label: "Ask about a return", href: "#ask-about-a-return" },
  { label: "FAQs", href: "#faqs" },
] as const;

export default function EquipmentReturnsSubNav() {
  return (
    <nav
      aria-label="On this page"
      className="sticky top-20 z-30 border-b border-[#E2E8F0] bg-white shadow-[0_2px_10px_0_rgba(12,42,74,0.04)]"
    >
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-6 overflow-x-auto px-6">
        {NAV_LINKS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap [font-family:var(--font-jakarta),sans-serif] text-[13.5px] font-semibold leading-[20px] text-[#475467] transition-colors hover:text-[#0E2F52]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
